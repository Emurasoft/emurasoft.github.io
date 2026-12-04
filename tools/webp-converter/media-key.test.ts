import { describe, expect, test } from 'bun:test';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import sharp from 'sharp';
import type { RawPixels } from './media-key';
import {
	byteKey,
	isAnimatedWebp,
	keyForBytes,
	mapPool,
	pixelKey,
	pixelKeyFromRaw,
	sniffFormat,
	writeFileAtomic,
} from './media-key';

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

const standardColor = { r: 12, g: 34, b: 56 };

const fromHex = (hex: string): Buffer => Buffer.from(hex.replaceAll(' ', ''), 'hex');

/** Builds a WebP header with the animation flag, long enough for the key helpers. */
const webpHeader = (flags: number): Buffer => {
	const bytes = Buffer.alloc(30);
	bytes.write('RIFF', 0, 'latin1');
	bytes.write('WEBP', 8, 'latin1');
	bytes.write('VP8X', 12, 'latin1');
	bytes[20] = flags;
	return bytes;
};

describe('sniffFormat', () => {
	test('identifies each container by its signature', async () => {
		expect(sniffFormat(await solidPng(2, 2, { r: 0, g: 0, b: 0 }))).toBe('png');
		expect(sniffFormat(await solidImage(2, 2, { r: 0, g: 0, b: 0 }, 'webp'))).toBe('webp');
		expect(sniffFormat(await solidImage(2, 2, { r: 0, g: 0, b: 0 }, 'jpeg'))).toBe('jpeg');
		expect(sniffFormat(await solidImage(2, 2, { r: 0, g: 0, b: 0 }, 'gif'))).toBe('gif');
		expect(sniffFormat(await solidImage(2, 2, { r: 0, g: 0, b: 0 }, 'tiff'))).toBe('tiff');
		expect(sniffFormat(fromHex('42 4d 00 00 00 00'))).toBe('bmp');
		expect(sniffFormat(Buffer.from('%PDF-1.7\n'))).toBe('pdf');
		expect(sniffFormat(fromHex('ff 0a 00 00'))).toBe('jxl');
		expect(sniffFormat(Buffer.from('\u0000\u0000\u0000\u000cjP  \r\n'))).toBe('jp2');
		expect(sniffFormat(fromHex('00 00 00 18 66 74 79 70 61 76 69 66'))).toBe('heif');
		expect(sniffFormat(Buffer.from('not an image at all'))).toBe('unknown');
	});

	test('accepts an SVG with a declaration, a BOM, or a comment in front', () => {
		const body = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>';
		expect(sniffFormat(Buffer.from(body))).toBe('svg');
		expect(sniffFormat(Buffer.from(`﻿  \n${body}`))).toBe('svg');
		expect(sniffFormat(Buffer.from(`<?xml version="1.0"?>\n${body}`))).toBe('svg');
		expect(sniffFormat(Buffer.from(`<!-- exported -->\n${body}`))).toBe('svg');
		expect(sniffFormat(Buffer.from('<?xml version="1.0"?><note/>'))).toBe('unknown');
	});
});

describe('isAnimatedWebp', () => {
	test('reads the VP8X animation flag', () => {
		expect(isAnimatedWebp(webpHeader(0x02))).toBe(true);
		expect(isAnimatedWebp(webpHeader(0x12))).toBe(true);
		expect(isAnimatedWebp(webpHeader(0x00))).toBe(false);
		expect(isAnimatedWebp(webpHeader(0x10))).toBe(false);
	});

	test('is false for a simple lossy WebP, which has no VP8X chunk', async () => {
		const bytes = await solidImage(2, 2, { r: 10, g: 20, b: 30 }, 'webp');
		expect(isAnimatedWebp(bytes)).toBe(false);
	});
});

describe('pixelKey', () => {
	test('is deterministic for one image', async () => {
		const bytes = await solidPng(8, 4, standardColor);
		const first = await pixelKey(bytes);
		const second = await pixelKey(bytes);
		expect(first.key).toBe(second.key);
		expect(first.width).toBe(8);
		expect(first.height).toBe(4);
	});

	test('matches the same picture in another container', async () => {
		const png = await solidPng(8, 4, standardColor);
		const webp = await solidImage(8, 4, standardColor, 'webp');
		expect((await pixelKey(png)).key).toBe((await pixelKey(webp)).key);
	});

	test('ignores a fully opaque alpha channel', async () => {
		const rgb = await solidPng(8, 4, standardColor);
		const rgba = await solidPng(8, 4, { ...standardColor, alpha: 255 });
		expect((await pixelKey(rgb)).key).toBe((await pixelKey(rgba)).key);
	});

	test('separates different pictures and different dimensions', async () => {
		const base = await pixelKey(await solidPng(8, 4, standardColor));
		const other = await pixelKey(await solidPng(8, 4, { r: 12, g: 34, b: 57 }));
		const larger = await pixelKey(await solidPng(4, 8, standardColor));
		expect(base.key).not.toBe(other.key);
		expect(base.key).not.toBe(larger.key);
	});

	test('keys already-decoded pixels the same as the image they came from', async () => {
		const bytes = await solidPng(8, 4, standardColor);
		const { data, info } = await sharp(bytes, { failOn: 'warning' })
			.toColourspace('srgb')
			.ensureAlpha()
			.raw({ depth: 'uchar' })
			.toBuffer({ resolveWithObject: true });
		const pixels: RawPixels = { data, width: info.width, height: info.height, channels: 4 };
		expect(pixelKeyFromRaw(pixels)).toBe((await pixelKey(bytes)).key);
	});

	test('cannot decode a file that is not an image', async () => {
		let failed = false;
		try {
			await pixelKey(Buffer.from('not an image at all'));
		} catch {
			failed = true;
		}
		expect(failed).toBe(true);
	});
});

describe('byteKey', () => {
	test('is deterministic and sensitive to a single byte', () => {
		const first = Buffer.from('same');
		const second = Buffer.from('same');
		const other = Buffer.from('samf');
		expect(byteKey(first)).toBe(byteKey(second));
		expect(byteKey(first)).not.toBe(byteKey(other));
		expect(byteKey(first).startsWith('b:')).toBe(true);
	});
});

describe('keyForBytes', () => {
	test('keys an SVG by its bytes', () => {
		const svg = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
		expect(keyForBytes(svg, 'svg')).resolves.toBe(byteKey(svg));
	});

	test('keys an animated WebP by its bytes', async () => {
		const animated = webpHeader(0x02);
		expect(await keyForBytes(animated, 'webp')).toBe(byteKey(animated));
	});

	test('keys a still WebP by its pixels', async () => {
		const webp = await solidImage(8, 4, standardColor, 'webp');
		expect(await keyForBytes(webp, 'webp')).toBe((await pixelKey(webp)).key);
	});

	test('returns no key for bytes it cannot decode', async () => {
		expect(await keyForBytes(Buffer.from('not an image at all'), 'png')).toBeUndefined();
	});
});

describe('mapPool', () => {
	test('keeps the input order when jobs finish out of order', async () => {
		const results = await mapPool([30, 10, 20], 3, async (delay) => {
			await Bun.sleep(delay);
			return delay;
		});
		expect(results).toEqual([30, 10, 20]);
	});
});

describe('writeFileAtomic', () => {
	test('creates missing directories, replaces the file, and leaves no temp file', async () => {
		const root = mkdtempSync(join(tmpdir(), 'webp-key-'));
		try {
			const path = join(root, 'deep', 'nested', 'file.bin');
			await writeFileAtomic(path, Buffer.from('first'));
			await writeFileAtomic(path, Buffer.from('second'));
			expect(readFileSync(path, 'utf8')).toBe('second');
			expect(readdirSync(dirname(path))).toEqual(['file.bin']);
		} finally {
			rmSync(root, { recursive: true, force: true, maxRetries: 5 });
		}
	});
});
