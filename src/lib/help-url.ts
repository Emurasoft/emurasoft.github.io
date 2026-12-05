import { isLang, type Lang } from './langs';
import { HELP_ORIGIN } from './origin';

export { HELP_ORIGIN } from './origin';

export const RESERVED_ROUTES = ['search', 'genindex'] as const;

const SAFE = /[A-Za-z0-9_.~-]/;
const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:/;

/** Percent-encode one path segment the way Python's quote() does. */
const encodeSegment = (segment: string): string => {
	const bytes = new TextEncoder().encode(segment);
	let out = '';
	for (const byte of bytes) {
		const char = String.fromCharCode(byte);
		if (byte < 0x80 && SAFE.test(char)) {
			out += char;
		} else {
			out += `%${byte.toString(16).toUpperCase().padStart(2, '0')}`;
		}
	}
	return out;
};

const encodePath = (path: string): string => {
	return path.split('/').map(encodeSegment).join('/');
};

/** Mirror help_urls.served_path(). */
export const servedPath = (docname: string): string => {
	if (docname === 'index') {
		return '';
	}
	if (docname.endsWith('/index')) {
		return encodePath(docname.slice(0, -'index'.length));
	}
	return encodePath(docname);
};

/** Mirror help_urls.served_url(). */
export const servedUrl = (url: string): string => {
	if (url.endsWith('/index.html')) {
		return url.slice(0, -'index.html'.length);
	}
	if (url.endsWith('.html')) {
		return url.slice(0, -'.html'.length);
	}
	return url;
};

export const isExternalHref = (href: string): boolean => {
	if (href.startsWith('//')) {
		return true;
	}
	return SCHEME.test(href);
};

/** The URL path the Worker serves for a docname. */
export const servedHref = (lang: Lang, docname: string): string => {
	return `/${lang}/${servedPath(docname)}`;
};

export const canonicalUrl = (lang: Lang, docname: string): string => {
	return `${HELP_ORIGIN}${servedHref(lang, docname)}`;
};

/** The build output file for a docname, relative to the output directory. */
export const entryOutputFile = (lang: Lang, docname: string): string => {
	return `${lang}/${docname}.html`;
};

/**
 * The build output file for a page's Markdown copy, relative to the output
 * directory. A section page keeps the shape `routeParam` gives the HTML route,
 * so `cmd/index` writes `cmd.md` and the language home writes `index.md`.
 */
export const markdownOutputFile = (lang: Lang, docname: string): string => {
	return `${lang}/${routeParam(docname)}.md`;
};

/** The served path of a page's Markdown copy. */
export const markdownAssetPath = (lang: Lang, docname: string): string => {
	return `/${markdownOutputFile(lang, docname)}`;
};

/** The absolute Markdown URL a page advertises with its alternate link. */
export const markdownUrl = (lang: Lang, docname: string): string => {
	return `${HELP_ORIGIN}${markdownAssetPath(lang, docname)}`;
};

/**
 * The Markdown asset a page request should try, or null when the path names
 * something other than a page. The root path and a dotted last segment such as
 * `sitemap.xml` or an image file keep the HTML or asset behavior.
 */
export const markdownPathForRequest = (pathname: string): string | null => {
	let trimmed = pathname;
	if (trimmed.endsWith('/')) {
		trimmed = trimmed.slice(0, -1);
	}
	const segments = trimmed.split('/').filter((segment) => segment !== '');
	if (segments.length === 0) {
		return null;
	}
	const lang = segments[0];
	if (!isLang(lang)) {
		return null;
	}
	if (segments.length === 1) {
		return `/${lang}/index.md`;
	}
	if (segments[segments.length - 1].includes('.')) {
		return null;
	}
	return `${trimmed}.md`;
};

/**
 * The catch-all route parameter for a docname. Astro's `file` build format
 * writes `cmd.html` for a section page, so the trailing `index` is dropped;
 * the build integration moves it to `cmd/index.html` afterwards.
 */
export const routeParam = (docname: string): string => {
	if (docname.endsWith('/index')) {
		return docname.slice(0, -'/index'.length);
	}
	return docname;
};

/** Whether a docname collides with a route the site generates itself. */
export const isReservedRoute = (docname: string): boolean => {
	return RESERVED_ROUTES.some((route) => route === docname);
};

/** Fail when a docname would collide with a route the site generates itself. */
export const assertRoutable = (lang: Lang, docname: string): void => {
	if (isReservedRoute(docname)) {
		throw new Error(`Reserved Help route: ${lang}/${docname}`);
	}
};
