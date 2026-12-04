import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Lang } from '../langs';

export interface ImageSize {
	readonly width: number;
	readonly height: number;
}

// A PNG starts with this signature, then a 13-byte IHDR chunk. The chunk type
// is at 12 and the big-endian width and height at 16 and 20.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const PNG_MIN_LENGTH = 24;
const PNG_IHDR = 'IHDR';

const JPEG_SOI = 0xd8;
const JPEG_EOI = 0xd9;
const JPEG_SOS = 0xda;
const JPEG_SOF_FIRST = 0xc0;
const JPEG_SOF_LAST = 0xcf;
// 0xC4, 0xC8, and 0xCC share the start-of-frame range but are not frames.
const JPEG_NON_FRAME_MARKERS = new Set([0xc4, 0xc8, 0xcc]);

const sizeCache = new Map<string, ImageSize>();

/**
 * Read the intrinsic pixel dimensions of a PNG or JPEG header. Returns null
 * for every other format and for a truncated or implausible header.
 */
export const readImageSize = (data: Uint8Array): ImageSize | null => {
	const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
	const png = readPngSize(view, data.byteLength);
	if (png !== null) {
		return png;
	}
	return readJpegSize(view, data.byteLength);
};

/**
 * Read an image from `public/<lang>/_images` and cache its dimensions. The
 * Help build fails rather than emit an image whose space it cannot reserve.
 */
export const imageFileSize = (lang: Lang, basename: string): ImageSize => {
	const key = `${lang}/${basename}`;
	const cached = sizeCache.get(key);
	if (cached !== undefined) {
		return cached;
	}
	const path = resolve(process.cwd(), 'public', lang, '_images', basename);
	let data: Buffer;
	try {
		data = readFileSync(path);
	} catch {
		throw new Error(`Cannot read the image file "${lang}/_images/${basename}"`);
	}
	const size = readImageSize(data);
	if (size === null) {
		throw new Error(`Cannot determine the dimensions of "${lang}/_images/${basename}"`);
	}
	sizeCache.set(key, size);
	return size;
};

const readPngSize = (view: DataView, length: number): ImageSize | null => {
	if (length < PNG_MIN_LENGTH) {
		return null;
	}
	if (!PNG_SIGNATURE.every((byte, index) => view.getUint8(index) === byte)) {
		return null;
	}
	const chunkType = String.fromCharCode(
		view.getUint8(12),
		view.getUint8(13),
		view.getUint8(14),
		view.getUint8(15),
	);
	if (chunkType !== PNG_IHDR) {
		return null;
	}
	const width = view.getUint32(16);
	const height = view.getUint32(20);
	if (width === 0 || height === 0) {
		return null;
	}
	return { width, height };
};

const readJpegSize = (view: DataView, length: number): ImageSize | null => {
	if (length < 4 || view.getUint8(0) !== 0xff || view.getUint8(1) !== JPEG_SOI) {
		return null;
	}
	let offset = 2;
	while (offset < length) {
		if (view.getUint8(offset) !== 0xff) {
			return null;
		}
		// Markers may be preceded by any number of 0xFF fill bytes.
		let markerOffset = offset + 1;
		while (markerOffset < length && view.getUint8(markerOffset) === 0xff) {
			markerOffset++;
		}
		if (markerOffset >= length) {
			return null;
		}
		const marker = view.getUint8(markerOffset);
		if (marker === JPEG_EOI || marker === JPEG_SOS) {
			return null;
		}
		if (isStandaloneMarker(marker)) {
			offset = markerOffset + 1;
			continue;
		}
		// The segment length includes its own two bytes.
		const lengthOffset = markerOffset + 1;
		if (lengthOffset + 1 >= length) {
			return null;
		}
		const segmentLength = view.getUint16(lengthOffset);
		if (segmentLength < 2 || lengthOffset + segmentLength > length) {
			return null;
		}
		if (isStartOfFrame(marker)) {
			const height = view.getUint16(lengthOffset + 3);
			const width = view.getUint16(lengthOffset + 5);
			if (width === 0 || height === 0) {
				return null;
			}
			return { width, height };
		}
		offset = lengthOffset + segmentLength;
	}
	return null;
};

const isStandaloneMarker = (marker: number): boolean => {
	return marker === 0x01 || marker === JPEG_SOI || (marker >= 0xd0 && marker <= 0xd7);
};

const isStartOfFrame = (marker: number): boolean => {
	return marker >= JPEG_SOF_FIRST && marker <= JPEG_SOF_LAST && !JPEG_NON_FRAME_MARKERS.has(marker);
};
