/**
 * File helpers for the converter: format sniffing, a bounded job pool, and
 * atomic writes.
 *
 * Format detection reads the file's bytes rather than its name. `mapPool`
 * bounds concurrent sharp jobs, and `writeFileAtomic` writes through a
 * temporary file so a reader never sees a half-written image.
 */
import { randomUUID } from 'node:crypto';
import { mkdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { basename, dirname, join } from 'node:path';
import sharp from 'sharp';

/** How many header bytes an SVG check reads; every other format decides in the first few. */
const HEADER_BYTES = 64 * 1024;

/** Rename retries, for the antivirus and indexer locks Windows takes briefly. */
const RENAME_RETRY_DELAYS = [50, 150, 400];

const MEDIA_FORMATS = [
	'svg',
	'webp',
	'png',
	'jpeg',
	'gif',
	'tiff',
	'heif',
	'bmp',
	'pdf',
	'jxl',
	'jp2',
	'unknown',
] as const;

/**
 * One sharp job per image, many images at once: libvips would otherwise give a
 * single image every core and the pool would gain nothing. The operation cache
 * is off so a scan of many images does not keep their pixels in memory.
 */
sharp.concurrency(1);
sharp.cache(false);

/** The most sharp jobs a folder scan runs at once. */
export const mediaPoolLimit = Math.min(availableParallelism(), 8);

export type Diagnostic = (line: string) => void;

export type MediaFormat = (typeof MEDIA_FORMATS)[number];

/** How the converter handled an image: by its pixels, or by its exact bytes. */
export type KeyKind = 'pixel' | 'byte';

/** Pixels in the converter's normalized form: 8-bit sRGB with an alpha channel. */
export interface RawPixels {
	data: Buffer;
	width: number;
	height: number;
	channels: 4;
}

/** Runs `fn` over `items` with at most `limit` jobs in flight, keeping the input order. */
export const mapPool = async <T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> => {
	const results: R[] = [];
	let next = 0;
	const worker = async (): Promise<void> => {
		while (next < items.length) {
			const index = next;
			next += 1;
			results[index] = await fn(items[index]);
		}
	};
	const workers: Promise<void>[] = [];
	for (let started = 0; started < Math.min(limit, items.length); started += 1) {
		workers.push(worker());
	}
	await Promise.all(workers);
	return results;
};

const startsWithAscii = (bytes: Buffer, text: string, offset = 0): boolean =>
	bytes.length >= offset + text.length && bytes.toString('latin1', offset, offset + text.length) === text;

const looksLikeSvg = (bytes: Buffer): boolean => {
	// Binary formats cannot start with a byte that begins an XML document, so
	// only a candidate document pays for decoding its first 64 KiB.
	const first = bytes[0];
	const starting =
		first === 0x3c || first === 0xef || first === 0x20 || first === 0x09 || first === 0x0a || first === 0x0d;
	if (!starting) {
		return false;
	}
	const text = bytes.subarray(0, HEADER_BYTES).toString('utf8').replace(/^﻿/, '').trimStart().toLowerCase();
	if (!text.includes('<svg')) {
		return false;
	}
	return (
		text.startsWith('<?xml') || text.startsWith('<!doctype svg') || text.startsWith('<!--') || text.startsWith('<svg')
	);
};

/** Identifies a file by its content, never by its extension. */
export const sniffFormat = (bytes: Buffer): MediaFormat => {
	if (looksLikeSvg(bytes)) {
		return 'svg';
	}
	if (startsWithAscii(bytes, 'RIFF') && startsWithAscii(bytes, 'WEBP', 8)) {
		return 'webp';
	}
	if (bytes.length >= 4 && bytes[0] === 0x89 && startsWithAscii(bytes, 'PNG', 1)) {
		return 'png';
	}
	if (bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
		return 'jpeg';
	}
	if (startsWithAscii(bytes, 'GIF8')) {
		return 'gif';
	}
	if (startsWithAscii(bytes, 'II*\u0000') || startsWithAscii(bytes, 'MM\u0000*')) {
		return 'tiff';
	}
	if (startsWithAscii(bytes, '%PDF')) {
		return 'pdf';
	}
	if (startsWithAscii(bytes, 'BM')) {
		return 'bmp';
	}
	if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0x0a) {
		return 'jxl';
	}
	if (startsWithAscii(bytes, 'JXL ', 4)) {
		return 'jxl';
	}
	if (startsWithAscii(bytes, 'jP', 4)) {
		return 'jp2';
	}
	if (startsWithAscii(bytes, 'ftyp', 4)) {
		return 'heif';
	}
	return 'unknown';
};

/** Reads the VP8X animation flag, which a still image never carries. */
export const isAnimatedWebp = (bytes: Buffer): boolean =>
	startsWithAscii(bytes, 'RIFF') &&
	startsWithAscii(bytes, 'WEBP', 8) &&
	startsWithAscii(bytes, 'VP8X', 12) &&
	bytes.length >= 21 &&
	(bytes[20] & 0x02) !== 0;

const errorCode = (error: unknown): string | undefined => {
	if (error instanceof Error && 'code' in error) {
		const code: unknown = error.code;
		if (typeof code === 'string') {
			return code;
		}
	}
	return undefined;
};

/**
 * Writes through a temporary file in the same directory, then renames it over
 * the destination, so a reader never sees a half-written image. On Windows the
 * rename replaces the destination, but antivirus scans can hold it briefly, so
 * a locked rename is retried.
 */
export const writeFileAtomic = async (destination: string, data: Buffer): Promise<void> => {
	const directory = dirname(destination);
	mkdirSync(directory, { recursive: true });
	const temporary = join(directory, `.${basename(destination)}.${process.pid}.${randomUUID()}.tmp`);
	writeFileSync(temporary, data, { flag: 'wx' });
	try {
		await renameWithRetry(temporary, destination);
	} catch (error) {
		try {
			unlinkSync(temporary);
		} catch {
			// The temporary file is already gone.
		}
		throw error;
	}
};

const renameWithRetry = async (from: string, to: string): Promise<void> => {
	let attempt = 0;
	for (;;) {
		try {
			renameSync(from, to);
			return;
		} catch (error) {
			const code = errorCode(error);
			const retryable = code === 'EPERM' || code === 'EBUSY' || code === 'EACCES';
			if (!retryable || attempt >= RENAME_RETRY_DELAYS.length) {
				throw error;
			}
			await Bun.sleep(RENAME_RETRY_DELAYS[attempt]);
			attempt += 1;
		}
	}
};
