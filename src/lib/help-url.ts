import { parseEntryId } from './content-index';
import type { Lang } from './langs';

export const HELP_ORIGIN = 'https://help.emeditor.com';

export const RESERVED_ROUTES = ['search', 'genindex'] as const;

const SAFE = /[A-Za-z0-9_.~-]/;
const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:/;
const EXTERNAL_SCHEMES = ['mailto:', 'javascript:', 'data:'];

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

export const encodePath = (path: string): string => {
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
	if (EXTERNAL_SCHEMES.some((scheme) => href.startsWith(scheme))) {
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

export const docnameFromEntryId = (id: string): string => {
	return parseEntryId(id).docname;
};

/** Fail when a docname would collide with a route the site generates itself. */
export const assertRoutable = (lang: Lang, docname: string): void => {
	if (RESERVED_ROUTES.some((route) => route === docname)) {
		throw new Error(`Reserved Help route: ${lang}/${docname}`);
	}
};
