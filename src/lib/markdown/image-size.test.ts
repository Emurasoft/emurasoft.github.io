import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { imageFileSize, readImageSize } from './image-size';

const publicImage = (lang: string, name: string): string => resolve(process.cwd(), 'public', lang, '_images', name);

const pngBytes = (width: number, height: number): Uint8Array => {
	const bytes = new Uint8Array(24);
	bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
	const view = new DataView(bytes.buffer);
	view.setUint32(8, 13);
	bytes.set([0x49, 0x48, 0x44, 0x52], 12);
	view.setUint32(16, width);
	view.setUint32(20, height);
	return bytes;
};

const jpegBytes = (width: number, height: number): Uint8Array => {
	const bytes = new Uint8Array(24);
	bytes.set([0xff, 0xd8, 0xff, 0xc0, 0x00, 0x11, 0x08]);
	const view = new DataView(bytes.buffer);
	view.setUint16(7, height);
	view.setUint16(9, width);
	return bytes;
};

/** A 30-byte RIFF container whose first chunk has the given four-character type. */
const webpContainer = (chunkType: string): { bytes: Uint8Array; view: DataView } => {
	const bytes = new Uint8Array(30);
	bytes.set([0x52, 0x49, 0x46, 0x46], 0);
	bytes.set([0x57, 0x45, 0x42, 0x50], 8);
	for (let index = 0; index < 4; index++) {
		bytes[12 + index] = chunkType.charCodeAt(index);
	}
	return { bytes, view: new DataView(bytes.buffer) };
};

const setUint24LE = (bytes: Uint8Array, offset: number, value: number): void => {
	bytes[offset] = value & 0xff;
	bytes[offset + 1] = (value >>> 8) & 0xff;
	bytes[offset + 2] = (value >>> 16) & 0xff;
};

const webpVp8lBytes = (width: number, height: number): Uint8Array => {
	const { bytes, view } = webpContainer('VP8L');
	view.setUint32(16, 5, true);
	bytes[20] = 0x2f;
	const bits = ((width - 1) & 0x3fff) | (((height - 1) & 0x3fff) << 14);
	view.setUint32(21, bits, true);
	return bytes;
};

const webpVp8xBytes = (width: number, height: number): Uint8Array => {
	const { bytes, view } = webpContainer('VP8X');
	view.setUint32(16, 10, true);
	setUint24LE(bytes, 24, width - 1);
	setUint24LE(bytes, 27, height - 1);
	return bytes;
};

const webpVp8Bytes = (width: number, height: number): Uint8Array => {
	const { bytes, view } = webpContainer('VP8 ');
	view.setUint32(16, 10, true);
	bytes.set([0x9d, 0x01, 0x2a], 23);
	view.setUint16(26, width, true);
	view.setUint16(28, height, true);
	return bytes;
};

describe('readImageSize', () => {
	test('reads a PNG header', () => {
		expect(readImageSize(pngBytes(640, 480))).toEqual({ width: 640, height: 480 });
	});

	test('reads a real WebP', () => {
		const size = readImageSize(readFileSync(publicImage('en', 'bookmarkclear.webp')));
		expect(size).not.toBeNull();
		expect(size?.width).toBeGreaterThan(0);
		expect(size?.height).toBeGreaterThan(0);
	});

	test('reads a JPEG start-of-frame marker', () => {
		expect(readImageSize(jpegBytes(300, 140))).toEqual({ width: 300, height: 140 });
	});

	test('reads a real JPEG-sourced WebP', () => {
		expect(readImageSize(readFileSync(publicImage('ko', 'ie_run.webp')))).toEqual({ width: 300, height: 140 });
	});

	test('returns null for a truncated PNG', () => {
		expect(readImageSize(pngBytes(640, 480).slice(0, 20))).toBeNull();
	});

	test('returns null for a truncated JPEG', () => {
		expect(readImageSize(jpegBytes(300, 140).slice(0, 6))).toBeNull();
	});

	test('reads a VP8L WebP header', () => {
		expect(readImageSize(webpVp8lBytes(640, 480))).toEqual({ width: 640, height: 480 });
	});

	test('reads a VP8X WebP header', () => {
		expect(readImageSize(webpVp8xBytes(640, 480))).toEqual({ width: 640, height: 480 });
	});

	test('reads a VP8 WebP header', () => {
		expect(readImageSize(webpVp8Bytes(300, 140))).toEqual({ width: 300, height: 140 });
	});

	test('returns null for a truncated WebP', () => {
		expect(readImageSize(webpVp8lBytes(640, 480).slice(0, 29))).toBeNull();
	});

	test('returns null for an unknown WebP chunk', () => {
		const { bytes } = webpContainer('ANIM');
		expect(readImageSize(bytes)).toBeNull();
	});

	test('returns null for a VP8L chunk without its signature', () => {
		const bytes = webpVp8lBytes(640, 480);
		bytes[20] = 0x00;
		expect(readImageSize(bytes)).toBeNull();
	});

	test('returns null for a VP8 chunk without its start code', () => {
		const bytes = webpVp8Bytes(300, 140);
		bytes[23] = 0x00;
		expect(readImageSize(bytes)).toBeNull();
	});

	test('returns null for a VP8 frame with a zero dimension', () => {
		expect(readImageSize(webpVp8Bytes(0, 140))).toBeNull();
	});

	test('returns null for an unknown format', () => {
		expect(readImageSize(new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]))).toBeNull();
	});
});

describe('imageFileSize', () => {
	test('reads and caches a real image', () => {
		const first = imageFileSize('en', 'bookmarkclear.webp');
		const second = imageFileSize('en', 'bookmarkclear.webp');
		expect(first).toEqual(second);
		expect(first.width).toBeGreaterThan(0);
	});

	test('fails on a missing image', () => {
		expect(() => imageFileSize('en', 'missing-image-size-test.webp')).toThrow(
			'Cannot read the image file "en/_images/missing-image-size-test.webp"',
		);
	});
});
