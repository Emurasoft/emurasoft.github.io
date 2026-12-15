import { describe, expect, test } from 'bun:test';
import { renderSitemap, sitemapUrls, type SitemapUrl } from './sitemap';

describe('sitemapUrls', () => {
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
		const urls = await sitemapUrls('ja');
		const japaneseOnly = urls.find((url) => url.loc === 'https://help.emeditor.com/ja/history/v400');
		expect(japaneseOnly).toBeDefined();
		expect(japaneseOnly?.alternates.some((item) => item.lang === 'x-default')).toBe(false);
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
