import { parse } from 'node-html-parser';
import { normalizeText } from '../baseline/nav';
import type { Lang, PageFact, RootFact } from '../baseline/types';
import { extractPage } from '../baseline/extract';
import { parseLegacyTarget } from '../../src/lib/legacy-redirects';

export interface AstroRedirectFact {
	target: string;
	htmlLang: string;
	noindex: boolean;
	title: string;
	linkText: string;
}

/** Extract the facts a legacy redirect page must preserve from its built HTML. */
export const extractAstroRedirect = (html: string): AstroRedirectFact => {
	const root = parse(html, { comment: false });
	const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
	return {
		target: parseLegacyTarget(html),
		htmlLang: root.querySelector('html')?.getAttribute('lang') ?? '',
		noindex: robots.toLowerCase().includes('noindex'),
		title: normalizeText(root.querySelector('title')?.text ?? ''),
		linkText: normalizeText(root.querySelector('a')?.text ?? ''),
	};
};

export interface AstroRootFacts {
	noscriptRefresh: string;
	languageMap: Record<string, string>;
	defaultLanguage: string;
	root404: Pick<RootFact['root404'], 'title' | 'canonical' | 'htmlLang' | 'noindex'>;
}

/** Extract the root redirect and 404 facts from the built root files. */
export const extractAstroRoot = (indexHtml: string, notFoundHtml: string): AstroRootFacts => {
	const noscript = /<noscript>[\s\S]*?content="0;url=([^"]+)"/i.exec(indexHtml);
	if (noscript === null) {
		throw new Error('index.html: no noscript refresh');
	}
	const mapMatch = /const redirects = (\{[^}]*\})/.exec(indexHtml);
	if (mapMatch === null) {
		throw new Error('index.html: no language map');
	}
	const languageMap = JSON.parse(mapMatch[1]) as Record<string, string>;
	const fallbackMatch = /const fallback = "([^"]*)"/.exec(indexHtml);
	if (fallbackMatch === null) {
		throw new Error('index.html: no fallback');
	}
	const defaultMatch = /^\/([^/]+)\/$/.exec(fallbackMatch[1]);
	if (defaultMatch === null) {
		throw new Error(`index.html: unparsable fallback: ${fallbackMatch[1]}`);
	}
	return {
		noscriptRefresh: noscript[1],
		languageMap,
		defaultLanguage: defaultMatch[1],
		root404: readNotFound(notFoundHtml),
	};
};

const readNotFound = (html: string): AstroRootFacts['root404'] => {
	const root = parse(html, { comment: false });
	const robots = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? '';
	return {
		title: normalizeText(root.querySelector('title')?.text ?? ''),
		canonical: (root.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '').trim(),
		htmlLang: root.querySelector('html')?.getAttribute('lang') ?? '',
		noindex: robots.toLowerCase().includes('noindex'),
	};
};

/** Extract one built content page with the same rules as the baseline capture. */
export const extractAstroPage = (lang: Lang, outputFile: string, html: string, orphan: boolean): PageFact => {
	// The ported layout puts heading ids on the heading elements instead of
	// wrapping each section in `<section id>` the way Sphinx did, and it wraps
	// the content in a `<main>` element instead of Sphinx's `<div>`.
	return extractPage(lang, outputFile, html, orphan, {
		headingIdFallback: true,
		contentMarker: '<main class="body',
		contentTag: 'main',
	}).fact;
};
