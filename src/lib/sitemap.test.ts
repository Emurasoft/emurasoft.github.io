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
});

describe('renderSitemap', () => {
	test('writes only loc and lastmod, with escaped values', () => {
		const urls: SitemapUrl[] = [
			{ loc: 'https://help.emeditor.com/en/search?a=1&b=2', lastmod: null },
			{ loc: 'https://help.emeditor.com/en/', lastmod: '2026-12-14T18:37:58Z' },
		];
		expect(renderSitemap(urls)).toBe(
			[
				'<?xml version="1.0" encoding="UTF-8"?>',
				'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
				'\t<url>',
				'\t\t<loc>https://help.emeditor.com/en/search?a=1&amp;b=2</loc>',
				'\t</url>',
				'\t<url>',
				'\t\t<loc>https://help.emeditor.com/en/</loc>',
				'\t\t<lastmod>2026-12-14T18:37:58Z</lastmod>',
				'\t</url>',
				'</urlset>',
				'',
			].join('\n'),
		);
	});
});
