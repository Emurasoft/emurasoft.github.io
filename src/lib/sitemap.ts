import lastmodData from '../data/lastmod.json';
import { canonicalUrl, RESERVED_ROUTES } from './help-url';
import { LANGS, type Lang } from './langs';
import { getSiteDataSync } from './site';

const LASTMOD = lastmodData as Record<Lang, Record<string, string>>;

export interface SitemapAlternate {
	lang: Lang;
	href: string;
}

export interface SitemapUrl {
	loc: string;
	lastmod: string | null;
	alternates: SitemapAlternate[];
}

const RESERVED: readonly string[] = RESERVED_ROUTES;

/** Every URL a language's sitemap lists, sorted by `loc`. */
export function sitemapUrls(lang: Lang): SitemapUrl[] {
	const site = getSiteDataSync(lang);
	const docnames = [...site.index.keys()].filter((docname) => docname !== '404');
	for (const route of RESERVED) {
		docnames.push(route);
	}
	const urls = docnames.map((docname) => buildUrl(lang, docname));
	return urls.toSorted((a, b) => compareLoc(a.loc, b.loc));
}

function buildUrl(lang: Lang, docname: string): SitemapUrl {
	const alternates: SitemapAlternate[] = [];
	for (const other of LANGS) {
		if (RESERVED.includes(docname) || getSiteDataSync(other).index.has(docname)) {
			alternates.push({ lang: other, href: canonicalUrl(other, docname) });
		}
	}
	return {
		loc: canonicalUrl(lang, docname),
		lastmod: readLastmod(lang, docname),
		alternates,
	};
}

function readLastmod(lang: Lang, docname: string): string | null {
	if (RESERVED.includes(docname)) {
		return null;
	}
	const dates = LASTMOD[lang];
	if (!Object.hasOwn(dates, docname)) {
		throw new Error(`Missing sitemap lastmod for ${lang}/${docname}`);
	}
	return dates[docname];
}

function compareLoc(a: string, b: string): number {
	if (a < b) {
		return -1;
	}
	if (a > b) {
		return 1;
	}
	return 0;
}

export function renderSitemap(urls: readonly SitemapUrl[]): string {
	const lines = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
	];
	for (const url of urls) {
		lines.push('\t<url>');
		lines.push(`\t\t<loc>${escapeXml(url.loc)}</loc>`);
		if (url.lastmod !== null) {
			lines.push(`\t\t<lastmod>${escapeXml(url.lastmod)}</lastmod>`);
		}
		for (const alternate of url.alternates) {
			lines.push(
				`\t\t<xhtml:link rel="alternate" hreflang="${escapeXml(alternate.lang)}" href="${escapeXml(alternate.href)}"/>`,
			);
		}
		lines.push('\t</url>');
	}
	lines.push('</urlset>');
	return `${lines.join('\n')}\n`;
}

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}
