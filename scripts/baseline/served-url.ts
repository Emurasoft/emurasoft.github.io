import { posix } from 'node:path';
import { isExternalHref, servedUrl } from '../../src/lib/help-url';
import { ORIGIN } from './types';

export { encodePath, servedPath } from '../../src/lib/help-url';
export { isExternalHref, servedUrl };

export const isHelpUrl = (url: string): boolean => {
	return url.startsWith('https://help.emeditor.com/');
};

/** Return the directory of an output file, with a trailing slash. */
export const outputDir = (outputFile: string): string => {
	return `${posix.dirname(outputFile)}/`;
};

/**
 * Resolve an internal href against the output file's directory and return a
 * path relative to the build root. Anchors and external links return null.
 */
export const resolveHref = (outputFile: string, href: string): string | null => {
	const trimmed = href.trim();
	if (!trimmed || trimmed.startsWith('#')) {
		return null;
	}
	if (isExternalHref(trimmed)) {
		return null;
	}
	const withoutFragment = trimmed.split('#')[0].split('?')[0];
	if (!withoutFragment) {
		return null;
	}
	if (withoutFragment.startsWith('/')) {
		return posix.normalize(withoutFragment.slice(1));
	}
	return posix.normalize(posix.join(outputDir(outputFile), withoutFragment));
};

/** Turn a build-root-relative path into an absolute served URL. */
export const toServedUrl = (pathFromRoot: string): string => {
	return `/${servedUrl(pathFromRoot)}`;
};

export const resolveToServedUrl = (outputFile: string, href: string): string | null => {
	const resolved = resolveHref(outputFile, href);
	if (resolved === null) {
		return null;
	}
	return toServedUrl(resolved);
};

/** Strip the language directory and ".html" from a build-root-relative path. */
export const docnameFromOutput = (outputFile: string): string => {
	const withoutHtml = outputFile.endsWith('.html') ? outputFile.slice(0, -'.html'.length) : outputFile;
	return withoutHtml.split('/').slice(1).join('/');
};

/** Map an absolute help URL to a docname, or null for another origin. */
export const docnameFromUrl = (url: string, lang: string): string | null => {
	const prefix = `${ORIGIN}/${lang}/`;
	if (!url.startsWith(prefix)) {
		return null;
	}
	let rest = url.slice(prefix.length);
	if (rest === '' || rest.endsWith('/')) {
		rest += 'index';
	}
	return rest;
};
