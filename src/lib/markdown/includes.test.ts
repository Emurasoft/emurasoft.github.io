import { describe, expect, test } from 'bun:test';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { Code } from 'mdast';
import { markdownToHtml } from 'satteri';
import { expandInclude, helpIncludesPlugin, includeTargets, normalizeIncludedHeadings } from './includes';

const includeNode = (meta: string | null, value = ''): Code => {
	return { type: 'code', lang: '{include}', meta, value };
};

describe('normalizeIncludedHeadings', () => {
	test('nests the first heading under the page heading', () => {
		const result = normalizeIncludedHeadings('### One\n## Two\n### Three\n', 1);
		expect(result.text.trim()).toBe('## One\n## Two\n### Three');
		expect(result.lastDepth).toBe(3);
	});

	test('nests deeper headings one level below', () => {
		const result = normalizeIncludedHeadings('### A\n#### B\n', 1);
		expect(result.text.trim()).toBe('## A\n### B');
	});

	test('leaves headings inside fenced code untouched', () => {
		const result = normalizeIncludedHeadings('```md\n# literal\n```\n### Real\n', 1);
		expect(result.text).toContain('```md\n# literal\n```');
		expect(result.text).toContain('## Real');
	});
});

describe('expandInclude', () => {
	test('reads the file and shifts its headings', () => {
		const directory = mkdtempSync(join(tmpdir(), 'emeditor-help-include-'));
		try {
			writeFileSync(join(directory, 'inc.txt'), '### One\n');
			const result = expandInclude(includeNode('inc.txt'), directory, 'en/page.md', 1);
			expect(result.text.trim()).toBe('## One');
			expect(result.lastDepth).toBe(2);
		} finally {
			rmSync(directory, { recursive: true, force: true });
		}
	});

	test('fails on a missing path', () => {
		expect(() => expandInclude(includeNode(null), '.', 'en/page.md', 0)).toThrow(
			'Include directive is missing a file path in en/page.md',
		);
	});

	test('fails on an unsupported option', () => {
		expect(() => expandInclude(includeNode('inc.txt', ':start-line: 2'), '.', 'en/page.md', 0)).toThrow(
			'Unsupported {include} option ":start-line: 2" in en/page.md',
		);
	});

	test('fails on a missing file', () => {
		expect(() => expandInclude(includeNode('missing.txt'), '.', 'en/page.md', 0)).toThrow(
			'Missing include file "missing.txt" in en/page.md',
		);
	});
});

describe('includeTargets', () => {
	const directory = resolve('/', 'help', 'en', 'about');

	test('resolves each directive relative to the page', () => {
		const markdown = '```{include} ../../thirdPartyLicenses.txt\n```\n';
		expect(includeTargets(markdown, directory)).toEqual([resolve(directory, '../../thirdPartyLicenses.txt')]);
	});

	test('collects multiple directives', () => {
		const markdown = '```{include} one.txt\n```\n\n```{include} two.txt\n```\n';
		expect(includeTargets(markdown, directory)).toEqual([resolve(directory, 'one.txt'), resolve(directory, 'two.txt')]);
	});

	test('ignores a directive inside another fence', () => {
		const markdown = '```md\n```{include} inc.txt\n```\n```\n';
		expect(includeTargets(markdown, directory)).toEqual([]);
	});

	test('handles tilde fences and CRLF', () => {
		const markdown = '~~~{include} inc.txt\r\n~~~\r\n';
		expect(includeTargets(markdown, directory)).toEqual([resolve(directory, 'inc.txt')]);
	});

	test('ignores an indented fence and an empty path', () => {
		expect(includeTargets('    ```{include} inc.txt\n', directory)).toEqual([]);
		expect(includeTargets('```{include}\n```\n', directory)).toEqual([]);
	});
});

describe('helpIncludesPlugin', () => {
	test('splices the included file into the page', () => {
		const directory = mkdtempSync(join(tmpdir(), 'emeditor-help-include-'));
		try {
			writeFileSync(join(directory, 'inc.txt'), '### One\n\n## Two\n\n### Three\n');
			const pagePath = join(directory, 'page.md');
			const source = '# Page\n\n```{include} inc.txt\n```\n';
			const result = markdownToHtml(source, {
				mdastPlugins: [helpIncludesPlugin],
				fileURL: pathToFileURL(pagePath),
			});
			expect(result.html).toContain('<h2>One</h2>');
			expect(result.html).toContain('<h2>Two</h2>');
			expect(result.html).toContain('<h3>Three</h3>');
		} finally {
			rmSync(directory, { recursive: true, force: true });
		}
	});
});
