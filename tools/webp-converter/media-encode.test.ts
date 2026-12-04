import { describe, expect, test } from 'bun:test';
import sharp from 'sharp';
import type { PreparedImage } from './media-encode';
import { prepareImage, webpOptionsFor } from './media-encode';
import { sniffFormat } from './media-key';
import { isLosslessWebp } from './quantize';

interface Rgba {
	r: number;
	g: number;
	b: number;
	alpha?: number;
}

type ImageFormat = 'png' | 'jpeg' | 'gif' | 'tiff' | 'webp';

const solidImage = async (width: number, height: number, color: Rgba, format: ImageFormat): Promise<Buffer> => {
	let channels: 3 | 4 = 3;
	if (color.alpha !== undefined) {
		channels = 4;
	}
	const image = sharp({ create: { width, height, channels, background: color } });
	if (format === 'webp') {
		return image.webp({ lossless: true }).toBuffer();
	}
	if (format === 'jpeg') {
		return image.jpeg().toBuffer();
	}
	if (format === 'gif') {
		return image.gif().toBuffer();
	}
	if (format === 'tiff') {
		return image.tiff().toBuffer();
	}
	return image.png().toBuffer();
};

const solidPng = async (width: number, height: number, color: Rgba): Promise<Buffer> =>
	solidImage(width, height, color, 'png');

const solidLossyWebp = async (width: number, height: number, color: Rgba): Promise<Buffer> =>
	sharp({ create: { width, height, channels: 3, background: color } })
		.webp({ quality: 60 })
		.toBuffer();

/** A deterministic noise picture over 100 KB that quantization changes almost entirely. */
const noisyPng = async (): Promise<Buffer> => {
	const width = 220;
	const height = 220;
	const channels = 3;
	const data = Buffer.alloc(width * height * channels);
	let seed = 12345;
	for (let index = 0; index < data.length; index += 1) {
		seed = (seed * 1664525 + 1013904223) >>> 0;
		data[index] = seed >>> 24;
	}
	return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
};

/**
 * A 700x700 flat picture with deterministic noise in a centered 220x220 region,
 * about 10% of the area. The PNG is over 100 KB, while the one-color background
 * survives quantization, so the 256-color rule accepts it under the 15% cap.
 */
const moderateLargePng = async (): Promise<Buffer> => {
	const width = 700;
	const height = 700;
	const channels = 3;
	const data = Buffer.alloc(width * height * channels, 240);
	const startX = (width - 220) / 2;
	const startY = (height - 220) / 2;
	let seed = 12345;
	for (let y = startY; y < startY + 220; y += 1) {
		for (let x = startX; x < startX + 220; x += 1) {
			const offset = (y * width + x) * channels;
			seed = (seed * 1664525 + 1013904223) >>> 0;
			data[offset] = seed >>> 24;
			seed = (seed * 1664525 + 1013904223) >>> 0;
			data[offset + 1] = seed >>> 24;
			seed = (seed * 1664525 + 1013904223) >>> 0;
			data[offset + 2] = seed >>> 24;
		}
	}
	return sharp(data, { raw: { width, height, channels } }).png().toBuffer();
};

/** A 1x1 GIF with two frames, built by hand because sharp cannot create one. */
const ANIMATED_GIF = Buffer.from(
	'47494638396101000100800000000000ffffff21f90404000000002c0000000001000100000202440100' +
		'21f90404000000002c00000000010001000002024401003b',
	'hex',
);

/** One TIFF directory listing a 1x1 uncompressed grayscale image. */
const tiffDirectory = (stripOffset: number): Buffer => {
	const tags: [number, number, number, number][] = [
		[256, 3, 1, 1],
		[257, 3, 1, 1],
		[258, 3, 1, 8],
		[259, 3, 1, 1],
		[262, 3, 1, 1],
		[273, 4, 1, stripOffset],
		[277, 3, 1, 1],
		[278, 3, 1, 1],
		[279, 4, 1, 1],
	];
	const buffer = Buffer.alloc(2 + tags.length * 12 + 4);
	buffer.writeUInt16LE(tags.length, 0);
	for (const [index, tag] of tags.entries()) {
		const offset = 2 + index * 12;
		buffer.writeUInt16LE(tag[0], offset);
		buffer.writeUInt16LE(tag[1], offset + 2);
		buffer.writeUInt32LE(tag[2], offset + 4);
		buffer.writeUInt32LE(tag[3], offset + 8);
	}
	return buffer;
};

/** A two-page 1x1 grayscale TIFF, written by hand because sharp writes one page only. */
const multiPageTiff = (): Buffer => {
	const header = Buffer.from('49492a0008000000', 'hex');
	const first = tiffDirectory(236);
	first.writeUInt32LE(122, first.length - 4);
	return Buffer.concat([header, first, tiffDirectory(237), Buffer.from([0x00, 0xff])]);
};

/** Builds a WebP header with the animation flag. */
const webpHeader = (flags: number): Buffer => {
	const bytes = Buffer.alloc(30);
	bytes.write('RIFF', 0, 'latin1');
	bytes.write('WEBP', 8, 'latin1');
	bytes.write('VP8X', 12, 'latin1');
	bytes[20] = flags;
	return bytes;
};

interface RawImage {
	data: Buffer;
	width: number;
	height: number;
}

const decode = async (bytes: Buffer): Promise<RawImage> => {
	const { data, info } = await sharp(bytes, { failOn: 'warning', ignoreIcc: true })
		.toColourspace('srgb')
		.ensureAlpha()
		.raw({ depth: 'uchar' })
		.toBuffer({ resolveWithObject: true });
	return { data, width: info.width, height: info.height };
};

/** Compares alpha everywhere and RGB only where the pixel is visible. */
const visiblePixelsMatch = async (left: Buffer, right: Buffer): Promise<boolean> => {
	const [before, after] = await Promise.all([decode(left), decode(right)]);
	if (before.width !== after.width || before.height !== after.height) {
		return false;
	}
	for (let index = 0; index < before.data.length; index += 4) {
		if (before.data[index + 3] !== after.data[index + 3]) {
			return false;
		}
		if (before.data[index + 3] === 0) {
			continue;
		}
		if (
			before.data[index] !== after.data[index] ||
			before.data[index + 1] !== after.data[index + 1] ||
			before.data[index + 2] !== after.data[index + 2]
		) {
			return false;
		}
	}
	return true;
};

const failureOf = async (run: () => Promise<unknown>): Promise<string> => {
	try {
		await run();
	} catch (error) {
		if (error instanceof Error) {
			return error.message;
		}
		return String(error);
	}
	throw new Error('expected the call to fail');
};

const prepare = async (bytes: Buffer): Promise<PreparedImage> => prepareImage(bytes, 'fixture', () => {});

describe('webpOptionsFor', () => {
	test('uses lossless effort 6 for everything but a photograph', () => {
		expect(webpOptionsFor('jpeg')).toEqual({ quality: 60, effort: 4 });
		expect(webpOptionsFor('png')).toEqual({ lossless: true, effort: 6 });
		expect(webpOptionsFor('gif')).toEqual({ lossless: true, effort: 6 });
		expect(webpOptionsFor('tiff')).toEqual({ lossless: true, effort: 6 });
		expect(webpOptionsFor('heif')).toEqual({ lossless: true, effort: 6 });
	});
});

describe('prepareImage', () => {
	test('converts a PNG to a lossless WebP of the same pixels', async () => {
		const png = await solidPng(8, 4, { r: 12, g: 34, b: 56, alpha: 128 });
		const prepared = await prepare(png);
		expect(prepared.outputFormat).toBe('webp');
		expect(prepared.kind).toBe('pixel');
		expect(sniffFormat(prepared.bytes)).toBe('webp');
		expect(isLosslessWebp(prepared.bytes)).toBe(true);
		expect(prepared.format).toBe('png');
		expect(prepared.width).toBe(8);
		expect(prepared.height).toBe(4);
		expect(await visiblePixelsMatch(png, prepared.bytes)).toBe(true);
	});

	test('converts a JPEG at quality 60 and keeps its dimensions', async () => {
		const jpeg = await solidImage(16, 9, { r: 200, g: 100, b: 50 }, 'jpeg');
		const prepared = await prepare(jpeg);
		expect(prepared.format).toBe('jpeg');
		expect(prepared.width).toBe(16);
		expect(prepared.height).toBe(9);
		expect(sniffFormat(prepared.bytes)).toBe('webp');
		expect(isLosslessWebp(prepared.bytes)).toBe(false);
	});

	test('detects the format by content, not by name', async () => {
		const png = await solidPng(4, 4, { r: 1, g: 2, b: 3 });
		expect((await prepare(png)).format).toBe('png');
	});

	test('encodes a single-frame GIF losslessly', async () => {
		const gif = await solidImage(8, 6, { r: 30, g: 60, b: 90 }, 'gif');
		const prepared = await prepare(gif);
		expect(prepared.width).toBe(8);
		expect(prepared.height).toBe(6);
		expect(isLosslessWebp(prepared.bytes)).toBe(true);
		expect(await visiblePixelsMatch(gif, prepared.bytes)).toBe(true);
	});

	test('encodes a TIFF losslessly', async () => {
		const tiff = await solidImage(8, 6, { r: 30, g: 60, b: 90 }, 'tiff');
		const prepared = await prepare(tiff);
		expect(prepared.format).toBe('tiff');
		expect(isLosslessWebp(prepared.bytes)).toBe(true);
	});

	test('recompresses a lossless WebP', async () => {
		const webp = await solidImage(8, 4, { r: 1, g: 2, b: 3 }, 'webp');
		const prepared = await prepare(webp);
		expect(prepared.outputFormat).toBe('webp');
		expect(prepared.kind).toBe('pixel');
		expect(prepared.width).toBe(8);
		expect(isLosslessWebp(prepared.bytes)).toBe(true);
	});

	test('keeps the baseline when a large image would change too many pixels', async () => {
		const prepared = await prepare(await noisyPng());
		expect(prepared.quantized).toBe(false);
		expect(prepared.rejection).toBe('changed-pixels');
		expect(prepared.changedFraction).toBeGreaterThan(0.5);
	});

	test('writes the 256-color encoding of a large image when 85% of pixels survive', async () => {
		const prepared = await prepare(await moderateLargePng());
		expect(prepared.quantized).toBe(true);
		expect(prepared.rejection).toBeUndefined();
		expect(prepared.changedFraction).toBeGreaterThan(0.05);
		expect(prepared.changedFraction).toBeLessThanOrEqual(0.15);
	});

	test('never quantizes a JPEG, whose quality setting is the whole decision', async () => {
		const prepared = await prepare(await solidImage(16, 9, { r: 200, g: 100, b: 50 }, 'jpeg'));
		expect(prepared.quantized).toBeUndefined();
		expect(prepared.changedFraction).toBeUndefined();
	});

	test('copies a lossy WebP untouched instead of recompressing it', async () => {
		const webp = await solidLossyWebp(8, 4, { r: 10, g: 20, b: 30 });
		const prepared = await prepare(webp);
		expect(prepared.bytes.equals(webp)).toBe(true);
		expect(prepared.quantized).toBeUndefined();
	});

	test('passes an animated WebP through as bytes, so a still image never matches it', async () => {
		const animated = webpHeader(0x02);
		const prepared = await prepare(animated);
		expect(prepared.bytes.equals(animated)).toBe(true);
		expect(prepared.kind).toBe('byte');
		expect(prepared.animated).toBe(true);
	});

	test('passes an SVG through untouched', async () => {
		const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>');
		const prepared = await prepare(svg);
		expect(prepared.bytes.equals(svg)).toBe(true);
		expect(prepared.outputFormat).toBe('svg');
		expect(prepared.kind).toBe('byte');
	});

	test('rejects an animated GIF', async () => {
		expect(await failureOf(() => prepare(ANIMATED_GIF))).toBe('animated GIFs are not supported: fixture');
	});

	test('rejects a multi-page TIFF', async () => {
		expect(await failureOf(() => prepare(multiPageTiff()))).toBe(
			'multi-page tiff images are not supported (2 pages): fixture',
		);
	});

	test('rejects BMP with its own message, because this sharp build cannot decode it', async () => {
		const bmp = Buffer.concat([Buffer.from('BM'), Buffer.alloc(64)]);
		expect(await failureOf(() => prepare(bmp))).toBe('BMP is not supported by this sharp build: fixture');
	});

	test('rejects a PDF and other recognized but inconvertible formats', async () => {
		expect(await failureOf(() => prepare(Buffer.from('%PDF-1.7\n')))).toBe('unsupported image format "pdf": fixture');
	});

	test('reports a file that is not an image at all', async () => {
		const message = await failureOf(() => prepare(Buffer.from('plain text, definitely not an image')));
		expect(message.startsWith('cannot decode image: fixture: ')).toBe(true);
	});

	test('warns about an EXIF orientation without applying it', async () => {
		const lines: string[] = [];
		const jpeg = await sharp({ create: { width: 8, height: 4, channels: 3, background: { r: 9, g: 9, b: 9 } } })
			.withMetadata({ orientation: 6 })
			.jpeg()
			.toBuffer();
		const prepared = await prepareImage(jpeg, 'fixture.jpg', (line) => {
			lines.push(line);
		});
		expect(lines.some((line) => line.includes('EXIF orientation is not applied'))).toBe(true);
		expect(prepared.width).toBe(8);
		expect(prepared.height).toBe(4);
		const metadata = await sharp(prepared.bytes).metadata();
		expect(metadata.orientation ?? 1).toBe(1);
		expect(metadata.exif).toBeUndefined();
	});
});
