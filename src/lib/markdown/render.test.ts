import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderHelpMarkdown, renderHelpPage, renderHelpPageFile } from './render';

const pageURL = pathToFileURL(resolve(process.cwd(), 'src/content/help/en/index.md'));

describe('renderHelpMarkdown', () => {
	test('resolves a link against the real English index', async () => {
		const html = await renderHelpMarkdown('# Page\n\n[Notice](notice/index)\n', pageURL);
		expect(html).toContain('href="/en/notice/"');
	});

	test('fails on an unresolved link', async () => {
		let message: string | null = null;
		try {
			await renderHelpMarkdown('# Page\n\n[Missing](missing)\n', pageURL);
		} catch (error) {
			if (error instanceof Error) {
				message = error.message;
			}
		}
		expect(message).toBe('Unresolved internal link "missing" in en/index.md');
	});
});

describe('renderHelpPage', () => {
	test('returns headings in document order with IDs present in the HTML', async () => {
		const result = await renderHelpPage('# Page\n\n## Summary\n\n### Detail\n', pageURL);
		expect(result.headings).toEqual([
			{ level: 1, text: 'Page', id: 'page' },
			{ level: 2, text: 'Summary', id: 'summary' },
			{ level: 3, text: 'Detail', id: 'detail' },
		]);
		expect(result.html).toContain('<h1 id="page">');
		expect(result.html).toContain('<h3 id="detail">');
	});

	test('uses the assigned ID for an explicit target', async () => {
		const result = await renderHelpPage('(commandline_options)=\n## Options\n', pageURL);
		expect(result.headings).toEqual([{ level: 2, text: 'Options', id: 'options' }]);
		expect(result.html).toContain('<span id="commandline-options"></span><h2 id="options">Options</h2>');
	});

	test('returns the same HTML as renderHelpMarkdown', async () => {
		const markdown = '# Page\n\nSome *text*.\n';
		const result = await renderHelpPage(markdown, pageURL);
		expect(result.html).toBe(await renderHelpMarkdown(markdown, pageURL));
	});

	test('ends the document with one newline, matching the Astro content renderer', async () => {
		const result = await renderHelpPage('# Page\n', pageURL);
		expect(result.html.endsWith('\n')).toBe(true);
		expect(result.html.endsWith('\n\n')).toBe(false);
	});

	test('leaves an empty page empty', async () => {
		const result = await renderHelpPage('', pageURL);
		expect(result.html).toBe('');
	});
});

describe('renderHelpPageFile', () => {
	const filePath = resolve(process.cwd(), 'src/content/help/en/cmd/bookmarks/bookmark_toggle.md');

	test('returns headings for a real page', async () => {
		const { headings } = await renderHelpPageFile(filePath);
		expect(headings[0]).toEqual({ level: 1, text: 'Toggle Bookmark command', id: 'toggle-bookmark-command' });
		expect(headings).toContainEqual({ level: 2, text: 'Summary', id: 'summary' });
	});

	test('returns the same HTML as renderHelpMarkdown', async () => {
		const result = await renderHelpPageFile(filePath);
		const source = readFileSync(filePath, 'utf8');
		expect(result.html).toBe(await renderHelpMarkdown(source, pathToFileURL(filePath)));
	});
});
