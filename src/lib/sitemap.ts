import { lastmodFor } from './git-dates';
import { canonicalUrl } from './help-url';
import { type Lang } from './langs';
import { getDocnames } from './site';

export interface SitemapUrl {
	loc: string;
	lastmod: string | null;
}

/** Every URL a language's sitemap lists, sorted by `loc`. */
export const sitemapUrls = async (lang: Lang): Promise<SitemapUrl[]> => {
	const docnames = getDocnames(lang).list.filter((docname) => docname !== '404');
	const urls: SitemapUrl[] = [];
	for (const docname of docnames) {
		urls.push(await buildUrl(lang, docname));
	}
	return urls.toSorted((a, b) => compareLoc(a.loc, b.loc));
};

const buildUrl = async (lang: Lang, docname: string): Promise<SitemapUrl> => {
	return {
		loc: canonicalUrl(lang, docname),
		lastmod: await lastmodFor(lang, docname),
	};
};

const compareLoc = (a: string, b: string): number => {
	if (a < b) {
		return -1;
	}
	if (a > b) {
		return 1;
	}
	return 0;
};

export const renderSitemap = (urls: readonly SitemapUrl[]): string => {
	const lines = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
	];
	for (const url of urls) {
		lines.push('\t<url>');
		lines.push(`\t\t<loc>${escapeXml(url.loc)}</loc>`);
		if (url.lastmod !== null) {
			lines.push(`\t\t<lastmod>${escapeXml(url.lastmod)}</lastmod>`);
		}
		lines.push('\t</url>');
	}
	lines.push('</urlset>');
	return `${lines.join('\n')}\n`;
};

const escapeXml = (value: string): string => {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
};
