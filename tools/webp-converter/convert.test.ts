import { describe, expect, spyOn, test } from 'bun:test';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { main } from './convert';
import type { ConvertResult } from './convert-lib';
import { convertDirectories } from './convert-lib';
import { isLosslessWebp } from './quantize';

interface Rgba {
	r: number;
	g: number;
	b: number;
}

const solidPng = async (width: number, height: number, color: Rgba): Promise<Buffer> =>
	sharp({ create: { width, height, channels: 3, background: color } })
		.png()
		.toBuffer();

const solidJpeg = async (width: number, height: number, color: Rgba): Promise<Buffer> =>
	sharp({ create: { width, height, channels: 3, background: color } })
		.jpeg()
		.toBuffer();

const solidLossyWebp = async (width: number, height: number, color: Rgba): Promise<Buffer> =>
	sharp({ create: { width, height, channels: 3, background: color } })
		.webp({ quality: 60 })
		.toBuffer();

const SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>');

const imageDimensions = async (bytes: Buffer): Promise<{ width?: number; height?: number }> => {
	const metadata = await sharp(bytes).metadata();
	return { width: metadata.width, height: metadata.height };
};

const createDirectoryLink = (target: string, path: string): void => {
	try {
		symlinkSync(target, path, 'dir');
	} catch (error) {
		if (process.platform !== 'win32' || (error as NodeJS.ErrnoException).code !== 'EPERM') {
			throw error;
		}
		symlinkSync(target, path, 'junction');
	}
};

const linksAvailable = (() => {
	const root = mkdtempSync(join(tmpdir(), 'webp-convert-links-'));
	try {
		mkdirSync(join(root, 'target'));
		createDirectoryLink(join(root, 'target'), join(root, 'link'));
		return true;
	} catch {
		return false;
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
})();

const fileLinksAvailable = (() => {
	const root = mkdtempSync(join(tmpdir(), 'webp-convert-file-links-'));
	try {
		writeFileSync(join(root, 'target'), '');
		symlinkSync(join(root, 'target'), join(root, 'link'), 'file');
		return true;
	} catch {
		return false;
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
})();

const withRoot = async (run: (root: string) => Promise<void> | void): Promise<void> => {
	const root = mkdtempSync(join(tmpdir(), 'webp-convert-'));
	mkdirSync(join(root, 'public', 'en', '_images'), { recursive: true });
	try {
		await run(root);
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
};

const imagesDir = (root: string, lang = 'en'): string => join(root, 'public', lang, '_images');

const writeImage = (root: string, name: string, bytes: Buffer | string): string => {
	const path = join(imagesDir(root), name);
	writeFileSync(path, bytes);
	return path;
};

interface RunOptions {
	lines?: string[];
}

const runConvert = (root: string, directories: string[], options: RunOptions = {}): Promise<ConvertResult> =>
	convertDirectories({
		root,
		directories,
		onDiagnostic: (line) => {
			options.lines?.push(line);
		},
	});

/** Returns the rejection message, or an empty string when the promise resolved. */
const rejectionMessage = async (promise: Promise<unknown>): Promise<string> => {
	try {
		await promise;
	} catch (error) {
		if (error instanceof Error) {
			return error.message;
		}
		return String(error);
	}
	return '';
};

describe('convertDirectories', () => {
	test('converts a PNG in place and removes the source', async () => {
		await withRoot(async (root) => {
			const source = writeImage(root, 'shot.png', await solidPng(8, 4, { r: 1, g: 2, b: 3 }));
			const lines: string[] = [];

			const result = await runConvert(root, [imagesDir(root)], { lines });

			expect(result.failed).toBe(0);
			expect(result.directories).toEqual([{ directory: 'public/en/_images', converted: 1, unchanged: 0, failed: 0 }]);
			expect(existsSync(source)).toBe(false);
			const output = readFileSync(join(imagesDir(root), 'shot.webp'));
			expect(await imageDimensions(output)).toEqual({ width: 8, height: 4 });
			expect(isLosslessWebp(output)).toBe(true);
			expect(lines.some((line) => line.startsWith('convert: wrote public/en/_images/shot.webp (PNG '))).toBe(true);
		});
	});

	test('converts a JPEG at quality 60', async () => {
		await withRoot(async (root) => {
			const source = writeImage(root, 'photo.jpg', await solidJpeg(16, 9, { r: 200, g: 100, b: 50 }));

			await runConvert(root, [imagesDir(root)]);

			expect(existsSync(source)).toBe(false);
			const output = readFileSync(join(imagesDir(root), 'photo.webp'));
			expect(await imageDimensions(output)).toEqual({ width: 16, height: 9 });
			expect(isLosslessWebp(output)).toBe(false);
		});
	});

	test('leaves a lossy WebP and an SVG byte-identical', async () => {
		await withRoot(async (root) => {
			const webp = await solidLossyWebp(8, 4, { r: 10, g: 20, b: 30 });
			const webpPath = writeImage(root, 'photo.webp', webp);
			const svgPath = writeImage(root, 'logo.svg', SVG);

			const result = await runConvert(root, [imagesDir(root)]);

			expect(result.directories[0].unchanged).toBe(2);
			expect(result.directories[0].converted).toBe(0);
			expect(readFileSync(webpPath).equals(webp)).toBe(true);
			expect(readFileSync(svgPath).equals(SVG)).toBe(true);
		});
	});

	test('reports an unknown format and leaves the file alone', async () => {
		await withRoot(async (root) => {
			const source = writeImage(root, 'notes.txt', 'hello');
			const lines: string[] = [];

			const result = await runConvert(root, [imagesDir(root)], { lines });

			expect(result.failed).toBe(1);
			expect(result.directories[0].failed).toBe(1);
			expect(existsSync(source)).toBe(true);
			expect(lines.some((line) => line.startsWith('error: cannot decode image: public/en/_images/notes.txt'))).toBe(
				true,
			);
		});
	});

	test('rejects two sources that would write the same WebP before writing', async () => {
		await withRoot(async (root) => {
			const png = writeImage(root, 'a.png', await solidPng(8, 4, { r: 255, g: 0, b: 0 }));
			const jpeg = writeImage(root, 'a.jpg', await solidJpeg(8, 4, { r: 0, g: 0, b: 255 }));

			const message = await rejectionMessage(runConvert(root, [imagesDir(root)]));

			expect(message).toContain('two inputs would write the same destination: public/en/_images/a.webp');
			expect(existsSync(join(imagesDir(root), 'a.webp'))).toBe(false);
			expect(existsSync(png)).toBe(true);
			expect(existsSync(jpeg)).toBe(true);
		});
	});

	test('reports every file unchanged on a second run', async () => {
		await withRoot(async (root) => {
			writeImage(root, 'shot.png', await solidPng(8, 4, { r: 1, g: 2, b: 3 }));
			writeImage(root, 'photo.jpg', await solidJpeg(16, 9, { r: 200, g: 100, b: 50 }));
			await runConvert(root, [imagesDir(root)]);
			const webp = readFileSync(join(imagesDir(root), 'shot.webp'));

			const second = await runConvert(root, [imagesDir(root)]);

			expect(second.directories[0]).toEqual({
				directory: 'public/en/_images',
				converted: 0,
				unchanged: 2,
				failed: 0,
			});
			expect(readFileSync(join(imagesDir(root), 'shot.webp')).equals(webp)).toBe(true);
		});
	});

	test('converts every existing default folder when no --dir is given', async () => {
		await withRoot(async (root) => {
			mkdirSync(imagesDir(root, 'ja'), { recursive: true });
			writeImage(root, 'shot.png', await solidPng(4, 4, { r: 1, g: 2, b: 3 }));

			const code = await main([], root);

			expect(code).toBe(0);
			expect(existsSync(join(imagesDir(root), 'shot.webp'))).toBe(true);
		});
	});
});

const captureMain = async (
	argv: string[],
	root?: string,
): Promise<{ code: number; stdout: string[]; stderr: string[] }> => {
	const stdout: string[] = [];
	const stderr: string[] = [];
	const log = spyOn(console, 'log').mockImplementation((...args: unknown[]): void => {
		stdout.push(args.join(' '));
	});
	const error = spyOn(console, 'error').mockImplementation((...args: unknown[]): void => {
		stderr.push(args.join(' '));
	});
	try {
		const code = await main(argv, root);
		return { code, stdout, stderr };
	} finally {
		log.mockRestore();
		error.mockRestore();
	}
};

describe('main', () => {
	const usage = 'usage: bun tools/webp-converter/convert.ts';

	test('prints help to stdout and exits 0', async () => {
		const result = await captureMain(['--help']);
		expect(result.code).toBe(0);
		expect(result.stdout.join('\n')).toContain(usage);
		expect(result.stderr).toEqual([]);
	});

	test('exits 2 for an unknown flag and for a missing --dir value', async () => {
		const unknown = await captureMain(['--dry-run']);
		expect(unknown.code).toBe(2);
		expect(unknown.stderr.join('\n')).toContain('usage: unknown flag: --dry-run');

		const missing = await captureMain(['--dir']);
		expect(missing.code).toBe(2);
		expect(missing.stderr.join('\n')).toContain('usage: flag needs an argument: --dir');
	});

	test('rejects an absolute --dir', async () => {
		await withRoot(async (root) => {
			const result = await captureMain(['--dir', imagesDir(root)], root);
			expect(result.code).toBe(2);
			expect(result.stderr.join('\n')).toContain('usage: --dir must be relative to the repository root');
		});
	});

	test('rejects a --dir that escapes public', async () => {
		await withRoot(async (root) => {
			const result = await captureMain(['--dir', 'public/../elsewhere'], root);
			expect(result.code).toBe(2);
			expect(result.stderr.join('\n')).toContain('usage: --dir must stay inside public/');
		});
	});

	test('exits 1 for a missing explicit --dir', async () => {
		await withRoot(async (root) => {
			const result = await captureMain(['--dir', 'public/ja/_images'], root);
			expect(result.code).toBe(1);
			expect(result.stderr.join('\n')).toContain('error: directory not found: public/ja/_images');
		});
	});

	test('converts the given --dir and prints a summary', async () => {
		await withRoot(async (root) => {
			writeImage(root, 'shot.png', await solidPng(4, 4, { r: 1, g: 2, b: 3 }));

			const result = await captureMain(['--dir', 'public/en/_images'], root);

			expect(result.code).toBe(0);
			expect(result.stderr.join('\n')).toContain('convert: public/en/_images: 1 converted, 0 unchanged, 0 failed');
			expect(result.stderr.join('\n')).toContain('convert: 1 converted, 0 unchanged, 0 failed');
			expect(existsSync(join(imagesDir(root), 'shot.webp'))).toBe(true);
		});
	});

	test.skipIf(!fileLinksAvailable)('skips an image whose destination is a symbolic link', async () => {
		const outside = mkdtempSync(join(tmpdir(), 'webp-outside-'));
		try {
			const outsideTarget = join(outside, 'target.webp');
			writeFileSync(outsideTarget, 'keep');
			await withRoot(async (root) => {
				const original = await solidPng(4, 4, { r: 1, g: 2, b: 3 });
				writeImage(root, 'shot.png', original);
				writeImage(root, 'other.png', await solidPng(4, 4, { r: 3, g: 2, b: 1 }));
				symlinkSync(outsideTarget, join(imagesDir(root), 'shot.webp'), 'file');

				const result = await captureMain(['--dir', 'public/en/_images'], root);

				expect(result.code).toBe(1);
				expect(result.stderr.join('\n')).toContain(
					'error: symbolic links are not allowed: public/en/_images/shot.webp',
				);
				expect(readFileSync(join(imagesDir(root), 'shot.png')).equals(original)).toBe(true);
				expect(readFileSync(outsideTarget, 'utf8')).toBe('keep');
				expect(existsSync(join(imagesDir(root), 'other.webp'))).toBe(true);
				expect(result.stderr.join('\n')).toContain(
					'convert: public/en/_images: 1 converted, 0 unchanged, 1 failed',
				);
			});
		} finally {
			rmSync(outside, { recursive: true, force: true, maxRetries: 5 });
		}
	});

	test('exits 1 when an image fails', async () => {
		await withRoot(async (root) => {
			writeImage(root, 'notes.txt', 'hello');

			const result = await captureMain(['--dir', 'public/en/_images'], root);

			expect(result.code).toBe(1);
			expect(result.stderr.join('\n')).toContain('convert: 0 converted, 0 unchanged, 1 failed');
		});
	});

	test.skipIf(!linksAvailable)('rejects a requested directory that is a link to an outside directory', async () => {
		const outside = mkdtempSync(join(tmpdir(), 'webp-outside-'));
		try {
			writeFileSync(join(outside, 'shot.png'), 'original');
			await withRoot(async (root) => {
				mkdirSync(join(root, 'public', 'ja'));
				createDirectoryLink(outside, join(root, 'public', 'ja', '_images'));

				const result = await captureMain(['--dir', 'public/ja/_images'], root);

				expect(result.code).toBe(1);
				expect(result.stderr.join('\n')).toContain(
					'error: symbolic links are not allowed in a directory path: public/ja/_images',
				);
				expect(readFileSync(join(outside, 'shot.png'), 'utf8')).toBe('original');
				expect(readdirSync(outside)).toEqual(['shot.png']);
			});
		} finally {
			rmSync(outside, { recursive: true, force: true, maxRetries: 5 });
		}
	});

	test.skipIf(!linksAvailable)('rejects a directory reached through a linked ancestor', async () => {
		const outside = mkdtempSync(join(tmpdir(), 'webp-outside-'));
		try {
			mkdirSync(join(outside, '_images'));
			writeFileSync(join(outside, '_images', 'shot.png'), 'original');
			await withRoot(async (root) => {
				createDirectoryLink(outside, join(root, 'public', 'ja'));

				const result = await captureMain(['--dir', 'public/ja/_images'], root);

				expect(result.code).toBe(1);
				expect(result.stderr.join('\n')).toContain(
					'error: symbolic links are not allowed in a directory path: public/ja',
				);
				expect(readFileSync(join(outside, '_images', 'shot.png'), 'utf8')).toBe('original');
				expect(readdirSync(join(outside, '_images'))).toEqual(['shot.png']);
			});
		} finally {
			rmSync(outside, { recursive: true, force: true, maxRetries: 5 });
		}
	});

	test.skipIf(!linksAvailable)('rejects a directory that links to another directory inside public', async () => {
		await withRoot(async (root) => {
			writeImage(root, 'shot.png', 'original');
			mkdirSync(join(root, 'public', 'ja'));
			createDirectoryLink(imagesDir(root), join(root, 'public', 'ja', '_images'));

			const result = await captureMain(['--dir', 'public/ja/_images'], root);

			expect(result.code).toBe(1);
			expect(result.stderr.join('\n')).toContain(
				'error: symbolic links are not allowed in a directory path: public/ja/_images',
			);
			expect(readFileSync(join(imagesDir(root), 'shot.png'), 'utf8')).toBe('original');
			expect(existsSync(join(imagesDir(root), 'shot.webp'))).toBe(false);
		});
	});

	test('ConvertError names a directory outside public', async () => {
		await withRoot(async (root) => {
			const message = await rejectionMessage(convertDirectories({ root, directories: [join(root, 'src')] }));
			expect(message).toContain('directory must stay inside public/: src');
		});
	});
});
