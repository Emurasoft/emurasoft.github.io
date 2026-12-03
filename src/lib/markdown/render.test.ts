import { describe, expect, test } from 'bun:test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderHelpMarkdown } from './render';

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
