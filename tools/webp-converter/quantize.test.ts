import { describe, expect, test } from 'bun:test';
import sharp from 'sharp';
import { pixelKey, pixelKeyFromRaw } from './media-key';
import {
	QUANTIZE_LARGE_MAX_CHANGED_FRACTION,
	QUANTIZE_LARGE_SOURCE_BYTES,
	QUANTIZE_MAX_CHANGED_FRACTION,
	changedPixelFraction,
	isLosslessWebp,
	optimizeLosslessWebp,
	quantizedChangeAcceptable,
} from './quantize';

const SIZE = 100;
const PHOTO_SIZE = 200;

type ColourAt = (x: number, y: number) => [number, number, number];

const rgbImage = (width: number, height: number, colourAt: ColourAt): Buffer => {
	const data = Buffer.alloc(width * height * 3);
	for (let y = 0; y < height; y += 1) {
		for (let x = 0; x < width; x += 1) {
			const offset = (y * width + x) * 3;
			const [red, green, blue] = colourAt(x, y);
			data[offset] = red;
			data[offset + 1] = green;
			data[offset + 2] = blue;
		}
	}
	return data;
};

const losslessWebp = async (data: Buffer, width: number, height: number): Promise<Buffer> =>
	sharp(data, { raw: { width, height, channels: 3 } })
		.webp({ lossless: true, effort: 4 })
		.toBuffer();

const lossyWebp = async (data: Buffer, width: number, height: number): Promise<Buffer> =>
	sharp(data, { raw: { width, height, channels: 3 } })
		.webp({ quality: 60 })
		.toBuffer();

const flat = (): ColourAt => () => [12, 34, 56];

/** A flat picture with a many-colored square in its top-left corner, one percent of the area. */
const patch = (): ColourAt => (x, y) => {
	if (x < SIZE / 10 && y < SIZE / 10) {
		return [(x * 37 + y * 11) % 256, (x * 17 + y * 53) % 256, (x * 91 + y * 7) % 256];
	}
	return [12, 34, 56];
};

const BAND_SIZE = 200;

/** A flat picture with a photographic band covering ten percent of the area. */
const band = (): ColourAt => (x, y) => {
	if (x < BAND_SIZE / 10) {
		return [
			Math.round(127 + 80 * Math.sin(x / 23) + 40 * Math.cos(y / 17)),
			Math.round(127 + 70 * Math.sin((x * y) / 4000)),
			Math.round(127 + 60 * Math.cos((x + y) / 31)),
		];
	}
	return [12, 34, 56];
};

/**
 * A photograph in miniature: smooth overlapping waves with thousands of
 * colors. A 256-color palette makes it much smaller but changes nearly every
 * pixel, so it is what the 5% clause rejects.
 */
const photograph = (): ColourAt => (x, y) => [
	Math.round(127 + 80 * Math.sin(x / 23) + 40 * Math.cos(y / 17)),
	Math.round(127 + 70 * Math.sin((x * y) / 4000)),
	Math.round(127 + 60 * Math.cos((x + y) / 31)),
];

const flatImage = (): Promise<Buffer> => losslessWebp(rgbImage(SIZE, SIZE, flat()), SIZE, SIZE);
const patchImage = (): Promise<Buffer> => losslessWebp(rgbImage(SIZE, SIZE, patch()), SIZE, SIZE);
const solidImage = (): Promise<Buffer> =>
	losslessWebp(
		rgbImage(SIZE, SIZE, () => [200, 200, 200]),
		SIZE,
		SIZE,
	);
const photographImage = (): Promise<Buffer> =>
	losslessWebp(rgbImage(PHOTO_SIZE, PHOTO_SIZE, photograph()), PHOTO_SIZE, PHOTO_SIZE);
const bandImage = (): Promise<Buffer> => losslessWebp(rgbImage(BAND_SIZE, BAND_SIZE, band()), BAND_SIZE, BAND_SIZE);

describe('isLosslessWebp', () => {
	test('distinguishes a lossless bitstream from a lossy one', async () => {
		const data = rgbImage(8, 8, photograph());
		expect(isLosslessWebp(await losslessWebp(data, 8, 8))).toBe(true);
		expect(isLosslessWebp(await lossyWebp(data, 8, 8))).toBe(false);
	});

	test('rejects another container and a truncated header', async () => {
		const png = await sharp(rgbImage(8, 8, flat()), { raw: { width: 8, height: 8, channels: 3 } })
			.png()
			.toBuffer();
		expect(isLosslessWebp(png)).toBe(false);
		expect(isLosslessWebp(Buffer.from('RIFF'))).toBe(false);
		expect(isLosslessWebp(Buffer.from('RIFF\u0000\u0000\u0000\u0000WEBP'))).toBe(false);
	});
});

describe('changedPixelFraction', () => {
	test('is zero for two encodings of the same picture', async () => {
		const image = await patchImage();
		expect(await changedPixelFraction(image, image)).toBe(0);
	});

	test('is one for two different pictures', async () => {
		expect(await changedPixelFraction(await flatImage(), await solidImage())).toBe(1);
	});

	test('counts the share of pixels that differ', async () => {
		const base = rgbImage(SIZE, SIZE, flat());
		const changed = rgbImage(SIZE, SIZE, (x, y) => {
			if (x < SIZE / 10 && y < SIZE / 10) {
				return [255, 255, 255];
			}
			return [12, 34, 56];
		});
		expect(
			await changedPixelFraction(await losslessWebp(base, SIZE, SIZE), await losslessWebp(changed, SIZE, SIZE)),
		).toBe(0.01);
	});

	test('treats different dimensions as entirely changed', async () => {
		const wide = await losslessWebp(rgbImage(8, 4, flat()), 8, 4);
		const tall = await losslessWebp(rgbImage(4, 8, flat()), 4, 8);
		expect(await changedPixelFraction(wide, tall)).toBe(1);
	});
});

describe('quantizedChangeAcceptable', () => {
	test('accepts a change under 5% at any source size', () => {
		expect(quantizedChangeAcceptable(0, 0)).toBe(true);
		expect(quantizedChangeAcceptable(0.0499, 0)).toBe(true);
		expect(quantizedChangeAcceptable(0.05, QUANTIZE_LARGE_SOURCE_BYTES)).toBe(false);
	});

	test('accepts at most 15% for a source over the size limit', () => {
		expect(quantizedChangeAcceptable(0.15, QUANTIZE_LARGE_SOURCE_BYTES + 1)).toBe(true);
		expect(quantizedChangeAcceptable(0.1501, QUANTIZE_LARGE_SOURCE_BYTES + 1)).toBe(false);
	});

	test('does not raise the limit at exactly the size limit', () => {
		expect(quantizedChangeAcceptable(0.1, QUANTIZE_LARGE_SOURCE_BYTES)).toBe(false);
	});
});

describe('optimizeLosslessWebp', () => {
	test('keeps a smaller candidate when few pixels change', async () => {
		const baseline = await patchImage();
		const outcome = await optimizeLosslessWebp(baseline, baseline.length);
		expect(outcome.quantized).toBe(true);
		expect(outcome.rejection).toBeUndefined();
		expect(outcome.bytes.length).toBeLessThan(baseline.length);
		expect(outcome.changedFraction).toBeLessThan(QUANTIZE_MAX_CHANGED_FRACTION);
	});

	test('keeps the baseline when the candidate changes too many pixels', async () => {
		const baseline = await photographImage();
		const outcome = await optimizeLosslessWebp(baseline, baseline.length);
		expect(outcome.quantized).toBe(false);
		expect(outcome.rejection).toBe('changed-pixels');
		expect(outcome.bytes.equals(baseline)).toBe(true);
	});

	test('rejects a large source that changes too many pixels', async () => {
		const baseline = await photographImage();
		const outcome = await optimizeLosslessWebp(baseline, QUANTIZE_LARGE_SOURCE_BYTES + 1);
		expect(outcome.quantized).toBe(false);
		expect(outcome.rejection).toBe('changed-pixels');
		expect(outcome.bytes.equals(baseline)).toBe(true);
	});

	test('accepts a large source that keeps at least 85% of its pixels', async () => {
		const baseline = await bandImage();
		const outcome = await optimizeLosslessWebp(baseline, QUANTIZE_LARGE_SOURCE_BYTES + 1);
		expect(outcome.quantized).toBe(true);
		expect(outcome.changedFraction).toBeGreaterThan(QUANTIZE_MAX_CHANGED_FRACTION);
		expect(outcome.changedFraction).toBeLessThanOrEqual(QUANTIZE_LARGE_MAX_CHANGED_FRACTION);
	});

	test('keeps the baseline when the candidate is not smaller', async () => {
		const baseline = await flatImage();
		const outcome = await optimizeLosslessWebp(baseline, baseline.length);
		expect(outcome.quantized).toBe(false);
		expect(outcome.rejection).toBe('larger');
		expect(outcome.bytes.equals(baseline)).toBe(true);
		expect(outcome.changedFraction).toBeUndefined();
	});

	test('keeps an own encoding the palette reproduces exactly without weighing a candidate', async () => {
		const baseline = await flatImage();
		const outcome = await optimizeLosslessWebp(baseline, baseline.length, true);
		expect(outcome.quantized).toBe(false);
		expect(outcome.rejection).toBe('larger');
		expect(outcome.bytes.equals(baseline)).toBe(true);
	});

	test('returns pixels that key the bytes it chose', async () => {
		const baseline = await patchImage();
		const outcome = await optimizeLosslessWebp(baseline, baseline.length);
		expect(outcome.quantized).toBe(true);
		expect(outcome.pixels).toBeDefined();
		expect(pixelKeyFromRaw(outcome.pixels!)).toBe((await pixelKey(outcome.bytes)).key);
	});
});
