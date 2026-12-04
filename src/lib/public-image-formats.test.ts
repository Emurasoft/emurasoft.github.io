import { describe, expect, test } from 'bun:test';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const PUBLIC_ROOT = join(import.meta.dir, '..', '..', 'public');
const RASTER_IMAGE = /\.(?:png|jpe?g|gif|avif|bmp|tiff?|ico|heic|heif)$/i;

const walk = (directory: string, files: string[]): void => {
	for (const entry of readdirSync(directory, { withFileTypes: true })) {
		const path = join(directory, entry.name);
		if (entry.isDirectory()) {
			walk(path, files);
			continue;
		}
		if (entry.isFile()) {
			files.push(path);
		}
	}
};

describe('public image formats', () => {
	test('keeps no PNG, JPEG, or other raster image under public', () => {
		const files: string[] = [];
		walk(PUBLIC_ROOT, files);
		// A walk that reached nothing would pass vacuously.
		expect(files.length).toBeGreaterThan(800);
		const offenders = files.filter((path) => RASTER_IMAGE.test(path));
		expect(offenders).toEqual([]);
	});
});
