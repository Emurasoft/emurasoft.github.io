import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { afterEach, beforeEach, describe, expect, test } from 'bun:test';
import { findProblems } from './check-served-urls';

let root: string;

const write = (relative: string, content: string): void => {
	const path = join(root, relative);
	mkdirSync(dirname(path), { recursive: true });
	writeFileSync(path, content);
};

const sitemap = (locs: readonly string[]): string => {
	const urls = locs.map((loc) => `\t<url><loc>${loc}</loc></url>`).join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
};

const page = (canonical: string, noindex = false, body = ''): string => {
	const robots = noindex ? '<meta name="robots" content="noindex">' : '';
	return `<!doctype html><html><head><title>Page</title>${robots}<link rel="canonical" href="${canonical}"></head><body>${body}</body></html>`;
};

beforeEach(() => {
	root = mkdtempSync(join(tmpdir(), 'check-served-urls-'));
});

afterEach(() => {
	rmSync(root, { recursive: true, force: true });
});

describe('findProblems', () => {
	test('reports a sitemap entry that points at a noindex page', async () => {
		write(
			'en/sitemap.xml',
			sitemap(['https://help.emeditor.com/en/foo', 'https://help.emeditor.com/en/search']),
		);
		write('en/foo.html', page('https://help.emeditor.com/en/foo'));
		write('en/search.html', page('https://help.emeditor.com/en/search', true));

		const { problems } = await findProblems(root);

		expect(problems).toEqual([
			{ file: 'en/search.html', link: 'sitemap lists a noindex page: https://help.emeditor.com/en/search' },
		]);
	});

	test('accepts a noindex page that is not submitted', async () => {
		write('sitemap_index.xml', sitemap(['https://help.emeditor.com/en/sitemap.xml']));
		write('en/sitemap.xml', sitemap(['https://help.emeditor.com/en/foo']));
		write('en/foo.html', page('https://help.emeditor.com/en/foo'));
		write('en/genindex.html', page('https://help.emeditor.com/en/genindex', true));

		const { problems } = await findProblems(root);

		expect(problems).toEqual([]);
	});

	test('still reports a served link that names a .html file', async () => {
		write(
			'en/page.html',
			page('https://help.emeditor.com/en/page', false, '<a href="/en/other.html">Other</a>'),
		);

		const { problems } = await findProblems(root);

		expect(problems).toEqual([{ file: 'en/page.html', link: '/en/other.html' }]);
	});
});
