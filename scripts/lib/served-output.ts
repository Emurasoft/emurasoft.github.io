import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { HELP_HOST, HELP_ORIGIN } from '../../src/lib/origin';
import { toPosixPath } from './paths';

const SITE_HOST = HELP_HOST;
const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:/;

export type UrlResolution = { status: 'external' } | { status: 'missing' } | { status: 'found'; file: string };

/** The served URL for a built HTML file, used as the base for relative links. */
export const pageUrlForOutputFile = (file: string): string => {
	const normalized = toPosixPath(file);
	let pathname: string;
	if (normalized === 'index.html') {
		pathname = '/';
	} else if (normalized.endsWith('/index.html')) {
		pathname = `/${normalized.slice(0, -'index.html'.length)}`;
	} else if (normalized.endsWith('.html')) {
		pathname = `/${normalized.slice(0, -'.html'.length)}`;
	} else {
		pathname = `/${normalized}`;
	}
	return `${HELP_ORIGIN}${encodeURI(pathname)}`;
};

/**
 * Resolve a link or image URL from a built page to a file under the output
 * root. External URLs, opaque schemes, fragments, and `/mcp` are skipped.
 */
export const outputFileForUrl = (root: string, url: string, pageUrl: string): UrlResolution => {
	const trimmed = url.trim();
	if (trimmed.startsWith('#')) {
		return { status: 'external' };
	}
	if (trimmed.startsWith('//')) {
		return { status: 'external' };
	}
	const scheme = SCHEME.exec(trimmed);
	if (scheme !== null && scheme[0].toLowerCase() !== 'http:' && scheme[0].toLowerCase() !== 'https:') {
		return { status: 'external' };
	}
	let parsed: URL;
	try {
		parsed = new URL(trimmed, pageUrl);
	} catch {
		return { status: 'external' };
	}
	if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
		return { status: 'external' };
	}
	if (parsed.hostname.toLowerCase() !== SITE_HOST) {
		return { status: 'external' };
	}
	if (parsed.pathname === '/mcp' || parsed.pathname.startsWith('/mcp/')) {
		return { status: 'external' };
	}
	return resolvePath(root, parsed.pathname);
};

const resolvePath = (root: string, pathname: string): UrlResolution => {
	const decoded = pathname.split('/').map(decodeSegment).join('/');
	const relative = decoded.replace(/^\/+/, '');
	const candidates = candidatesFor(relative, decoded.endsWith('/'));
	for (const candidate of candidates) {
		if (existsSync(join(root, candidate))) {
			return { status: 'found', file: candidate };
		}
	}
	return { status: 'missing' };
};

const candidatesFor = (relative: string, trailingSlash: boolean): string[] => {
	if (relative === '') {
		return ['index.html'];
	}
	if (trailingSlash) {
		return [`${relative}index.html`];
	}
	if (relative.toLowerCase().endsWith('.html')) {
		return [relative];
	}
	return [`${relative}.html`, `${relative}/index.html`, relative];
};

const decodeSegment = (segment: string): string => {
	try {
		return decodeURIComponent(segment);
	} catch {
		return segment;
	}
};
