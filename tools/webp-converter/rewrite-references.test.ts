import { describe, expect, spyOn, test } from 'bun:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { main, rewriteReferences } from './rewrite-references';

const withRoot = async (run: (root: string) => Promise<void> | void): Promise<void> => {
	const root = mkdtempSync(join(tmpdir(), 'webp-refs-'));
	mkdirSync(join(root, 'public', 'en', '_images'), { recursive: true });
	mkdirSync(join(root, 'src', 'content', 'help', 'en'), { recursive: true });
	try {
		await run(root);
	} finally {
		rmSync(root, { recursive: true, force: true, maxRetries: 5 });
	}
};

const writeImageName = (root: string, name: string): void => {
	writeFileSync(join(root, 'public', 'en', '_images', name), '');
};

const pagePath = (root: string, relativePath: string): string =>
	join(root, 'src', 'content', 'help', 'en', relativePath);

const writePage = (root: string, relativePath: string, text: string): string => {
	const path = pagePath(root, relativePath);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, text);
	return path;
};

const readPage = (root: string, relativePath: string): string => readFileSync(pagePath(root, relativePath), 'utf8');

const captureMain = (argv: string[], root: string): { code: number; stdout: string[]; stderr: string[] } => {
	const stdout: string[] = [];
	const stderr: string[] = [];
	const log = spyOn(console, 'log').mockImplementation((...args: unknown[]): void => {
		stdout.push(args.join(' '));
	});
	const error = spyOn(console, 'error').mockImplementation((...args: unknown[]): void => {
		stderr.push(args.join(' '));
	});
	try {
		const code = main(argv, root);
		return { code, stdout, stderr };
	} finally {
		log.mockRestore();
		error.mockRestore();
	}
};

describe('rewriteReferences', () => {
	test('rewrites every raster destination and leaves the rest alone', async () => {
		await withRoot((root) => {
			writeImageName(root, 'shot.webp');
			writeImageName(root, 'photo.webp');
			writeImageName(root, 'my shot.webp');
			writeImageName(root, 'logo.svg');
			writePage(
				root,
				'page.md',
				[
					'![two levels](../../images/shot.png)',
					'![one level](../images/shot.jpg)',
					'![upper case](../../images/SHOT.PNG)',
					'![jpeg alias](../../images/photo.jpeg)',
					'![query](../../images/shot.png?v=1)',
					'![fragment](../../images/shot.png#part)',
					'![angle](<../../images/shot.png>)',
					'![angle query](<../../images/shot.png?v=1#top>)',
					'![encoded](../../images/my%20shot.png)',
					'![nested ![inner]](../../images/shot.png)',
					'![external](https://example.com/shot.png)',
					'![root absolute](/en/_images/shot.png)',
					'![svg](../../images/logo.svg)',
					'![already](../../images/shot.webp)',
					'[page](../guide/index.md)',
					'[image link](../../images/shot.png)',
				].join('\r\n'),
			);

			const result = rewriteReferences({ root });

			expect(result.failed).toBe(0);
			expect(result.unmatched).toEqual([]);
			expect(result.filesChanged).toBe(1);
			expect(result.referencesChanged).toBe(11);
			expect(result.perLanguage).toContainEqual({ lang: 'en', files: 1, references: 11 });
			expect(readPage(root, 'page.md')).toBe(
				[
					'![two levels](../../images/shot.webp)',
					'![one level](../images/shot.webp)',
					'![upper case](../../images/shot.webp)',
					'![jpeg alias](../../images/photo.webp)',
					'![query](../../images/shot.webp?v=1)',
					'![fragment](../../images/shot.webp#part)',
					'![angle](<../../images/shot.webp>)',
					'![angle query](<../../images/shot.webp?v=1#top>)',
					'![encoded](../../images/my shot.webp)',
					'![nested ![inner]](../../images/shot.webp)',
					'![external](https://example.com/shot.png)',
					'![root absolute](/en/_images/shot.png)',
					'![svg](../../images/logo.svg)',
					'![already](../../images/shot.webp)',
					'[page](../guide/index.md)',
					'[image link](../../images/shot.webp)',
				].join('\r\n'),
			);
		});
	});

	test('touches only the files with a matching reference', async () => {
		await withRoot((root) => {
			writeImageName(root, 'shot.webp');
			writePage(root, 'changed.md', '![shot](../../images/shot.png)\n');
			writePage(root, 'untouched.md', '![svg](../../images/logo.svg)\n');

			const result = rewriteReferences({ root });

			expect(result.filesChanged).toBe(1);
			expect(result.referencesChanged).toBe(1);
			expect(readPage(root, 'untouched.md')).toBe('![svg](../../images/logo.svg)\n');
		});
	});

	test('changes nothing on a second run', async () => {
		await withRoot((root) => {
			writeImageName(root, 'shot.webp');
			writePage(root, 'page.md', '![shot](../../images/shot.png)\n');
			rewriteReferences({ root });
			const converted = readPage(root, 'page.md');

			const second = rewriteReferences({ root });

			expect(second.filesChanged).toBe(0);
			expect(second.referencesChanged).toBe(0);
			expect(second.unmatched).toEqual([]);
			expect(readPage(root, 'page.md')).toBe(converted);
		});
	});

	test('reports an unmatched raster reference and leaves it unchanged', async () => {
		await withRoot((root) => {
			writePage(root, 'page.md', '![gone](../../images/gone.png)\n');
			const lines: string[] = [];

			const result = rewriteReferences({
				root,
				onDiagnostic: (line) => {
					lines.push(line);
				},
			});

			expect(result.unmatched).toEqual([{ file: 'src/content/help/en/page.md', url: '../../images/gone.png' }]);
			expect(result.filesChanged).toBe(0);
			expect(readPage(root, 'page.md')).toBe('![gone](../../images/gone.png)\n');
			expect(lines).toContain('error: no WebP image for "../../images/gone.png" in src/content/help/en/page.md');
		});
	});

	test('reads a missing language folder as an empty map', async () => {
		await withRoot((root) => {
			writePage(root, 'page.md', '[en](../../images/gone.png)\n');

			const result = rewriteReferences({ root });

			expect(result.unmatched.length).toBe(1);
			expect(result.perLanguage.find((summary) => summary.lang === 'ja')).toEqual({
				lang: 'ja',
				files: 0,
				references: 0,
			});
		});
	});
});

describe('main', () => {
	test('prints a per-language summary and a total, and exits 0', async () => {
		await withRoot((root) => {
			writeImageName(root, 'shot.webp');
			writePage(root, 'page.md', '![shot](../../images/shot.png)\n');

			const result = captureMain([], root);

			expect(result.code).toBe(0);
			expect(result.stderr.join('\n')).toContain('rewrite: en: 1 references in 1 files');
			expect(result.stderr.join('\n')).toContain('rewrite: 1 references in 1 files across 5 languages');
		});
	});

	test('exits 1 for an unmatched reference', async () => {
		await withRoot((root) => {
			writePage(root, 'page.md', '![gone](../../images/gone.png)\n');

			const result = captureMain([], root);

			expect(result.code).toBe(1);
			expect(result.stderr.join('\n')).toContain('error: no WebP image for "../../images/gone.png"');
		});
	});

	test('exits 2 for an unknown argument and 0 for --help', async () => {
		await withRoot((root) => {
			const unknown = captureMain(['--dry-run'], root);
			expect(unknown.code).toBe(2);
			expect(unknown.stderr.join('\n')).toContain('usage: unexpected argument: --dry-run');

			const help = captureMain(['--help'], root);
			expect(help.code).toBe(0);
			expect(help.stdout.join('\n')).toContain('usage: bun tools/webp-converter/rewrite-references.ts');
		});
	});
});
