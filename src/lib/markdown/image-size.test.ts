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

describe('readImageSize', () => {
	test('reads a PNG header', () => {
		expect(readImageSize(pngBytes(640, 480))).toEqual({ width: 640, height: 480 });
	});

	test('reads a real PNG', () => {
		const size = readImageSize(readFileSync(publicImage('en', 'bookmarkclear.png')));
		expect(size).not.toBeNull();
		expect(size?.width).toBeGreaterThan(0);
		expect(size?.height).toBeGreaterThan(0);
	});

	test('reads a JPEG start-of-frame marker', () => {
		expect(readImageSize(jpegBytes(300, 140))).toEqual({ width: 300, height: 140 });
	});

	test('reads a real JPEG', () => {
		expect(readImageSize(readFileSync(publicImage('ko', 'ie_run.jpg')))).toEqual({ width: 300, height: 140 });
	});

	test('returns null for a truncated PNG', () => {
		expect(readImageSize(pngBytes(640, 480).slice(0, 20))).toBeNull();
	});

	test('returns null for a truncated JPEG', () => {
		expect(readImageSize(jpegBytes(300, 140).slice(0, 6))).toBeNull();
	});

	test('returns null for an unknown format', () => {
		expect(readImageSize(new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]))).toBeNull();
	});
});

describe('imageFileSize', () => {
	test('reads and caches a real image', () => {
		const first = imageFileSize('en', 'bookmarkclear.png');
		const second = imageFileSize('en', 'bookmarkclear.png');
		expect(first).toEqual(second);
		expect(first.width).toBeGreaterThan(0);
	});

	test('fails on a missing image', () => {
		expect(() => imageFileSize('en', 'missing-image-size-test.png')).toThrow(
			'Cannot read the image file "en/_images/missing-image-size-test.png"',
		);
	});
});
