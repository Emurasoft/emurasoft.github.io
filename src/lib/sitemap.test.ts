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
			const expected = baseline(lang).filter((url) => !isReserved(url.loc));
			const actual = await sitemapUrls(lang);
			expect(actual.map((url) => url.loc)).toEqual(expected.map((url) => url.loc));
			for (const [index, url] of actual.entries()) {
				const alternates = Object.fromEntries(
					url.alternates.filter((item) => item.lang !== 'x-default').map((item) => [item.lang, item.href]),
				);
				expect(alternates).toEqual(expected[index].existingAlternates);
				const xDefault = url.alternates.find((item) => item.lang === 'x-default');
				expect(xDefault?.href).toBe(expected[index].existingAlternates.en);
			}
			for (const url of actual) {
				expect(url.lastmod).toMatch(ISO_TIMESTAMP);
			}
		});
	}

	test('excludes search, genindex, and 404', async () => {
		const locs = (await sitemapUrls('en')).map((url) => url.loc);
		expect(locs).not.toContain('https://help.emeditor.com/en/search');
		expect(locs).not.toContain('https://help.emeditor.com/en/genindex');
		expect(locs).not.toContain('https://help.emeditor.com/en/404');
		expect(locs).toContain('https://help.emeditor.com/en/cmd/csv/align_center');
	});

	test('points x-default at the English page', async () => {
		const urls = await sitemapUrls('ko');
		const translated = urls.find((url) => url.loc === 'https://help.emeditor.com/ko/cmd/diff/compare_bookmark');
		const xDefault = translated?.alternates.find((item) => item.lang === 'x-default');
		expect(xDefault?.href).toBe('https://help.emeditor.com/en/cmd/diff/compare_bookmark');
	});

	test('omits x-default when English lacks the page', async () => {
		const urls = await sitemapUrls('ko');
		const koreanOnly = urls.find((url) => url.loc === 'https://help.emeditor.com/ko/cmd/edit/adjust_column');
		expect(koreanOnly?.alternates.some((item) => item.lang === 'x-default')).toBe(false);
	});
});

describe('renderSitemap', () => {
	test('writes the sitemap XML with escaped values and x-default last', () => {
		const urls: SitemapUrl[] = [
			{
				loc: 'https://help.emeditor.com/en/search?a=1&b=2',
				lastmod: null,
				alternates: [
					{ lang: 'en', href: 'https://help.emeditor.com/en/search' },
					{ lang: 'x-default', href: 'https://help.emeditor.com/en/search' },
				],
			},
		];
		const xml = renderSitemap(urls);
		expect(xml).toContain('<loc>https://help.emeditor.com/en/search?a=1&amp;b=2</loc>');
		expect(xml).toContain('<xhtml:link rel="alternate" hreflang="en" href="https://help.emeditor.com/en/search"/>');
		expect(xml).toContain(
			'<xhtml:link rel="alternate" hreflang="x-default" href="https://help.emeditor.com/en/search"/>',
		);
		expect(xml).not.toContain('<lastmod>');
	});
});
