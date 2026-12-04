import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { LANGS, type Lang } from './langs';
import { renderSitemap, sitemapUrls, type SitemapUrl } from './sitemap';

interface BaselineUrl {
	loc: string;
	lastmod: string | null;
	existingAlternates: Record<string, string>;
}

const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const RESERVED = ['search', 'genindex'];

const baseline = (lang: Lang): BaselineUrl[] => {
	const path = resolve(process.cwd(), `tests/fixtures/baseline/sitemaps/${lang}.json`);
	return (JSON.parse(readFileSync(path, 'utf8')) as { urls: BaselineUrl[] }).urls;
};

const isReserved = (loc: string): boolean => {
	return RESERVED.some((docname) => loc.endsWith(`/${docname}`));
};

describe('sitemapUrls', () => {
	for (const lang of LANGS) {
		test(`matches the ${lang} baseline URLs and alternates`, async () => {
			const expected = baseline(lang);
			const actual = await sitemapUrls(lang);
			expect(actual.map((url) => url.loc)).toEqual(expected.map((url) => url.loc));
			for (const [index, url] of actual.entries()) {
				const alternates = Object.fromEntries(url.alternates.map((item) => [item.lang, item.href]));
				expect(alternates).toEqual(expected[index].existingAlternates);
			}
			for (const url of actual) {
				if (isReserved(url.loc)) {
					expect(url.lastmod).toBeNull();
					continue;
				}
				expect(url.lastmod).toMatch(ISO_TIMESTAMP);
			}
		});
	}

	test('includes search and genindex but excludes 404', async () => {
		const urls = await sitemapUrls('en');
		const locs = urls.map((url) => url.loc);
		expect(locs).toContain('https://help.emeditor.com/en/search');
		expect(locs).toContain('https://help.emeditor.com/en/genindex');
		expect(locs).not.toContain('https://help.emeditor.com/en/404');
		expect(urls.find((url) => url.loc.endsWith('/search'))?.lastmod).toBeNull();
		expect(urls.find((url) => url.loc.endsWith('/genindex'))?.lastmod).toBeNull();
	});
});

describe('renderSitemap', () => {
	test('writes the sitemap XML with escaped values and no x-default', () => {
		const urls: SitemapUrl[] = [
			{
				loc: 'https://help.emeditor.com/en/search?a=1&b=2',
				lastmod: null,
				alternates: [{ lang: 'en', href: 'https://help.emeditor.com/en/search' }],
			},
		];
		const xml = renderSitemap(urls);
		expect(xml).toContain('<loc>https://help.emeditor.com/en/search?a=1&amp;b=2</loc>');
		expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://help.emeditor.com/en/search"/>');
		expect(xml).not.toContain('<lastmod>');
		expect(xml).not.toContain('x-default');
	});
});
