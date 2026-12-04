import { isReservedRoute, servedUrl } from './help-url';
import { isLang, type Lang } from './langs';
import { HELP_ORIGIN } from './origin';
import { hasDocname } from './site';

/** One checked-in legacy flat URL and the page it now redirects to. */
export interface LegacyRedirect {
	lang: Lang;
	source: string;
	target: string;
	external: boolean;
}

const HELP_PREFIX = `${HELP_ORIGIN}/`;
const META_REFRESH = /<meta[^>]*http-equiv=["']?refresh["']?[^>]*>/i;
const REFRESH_URL = /url=([^"'\s>]+)/i;

/** Whether a page is a legacy meta-refresh redirect stub. */
export const isMetaRefreshPage = (html: string): boolean => {
	return META_REFRESH.test(html);
};

/** Read the target URL from a legacy meta-refresh stub. */
export const parseLegacyTarget = (html: string): string => {
	const meta = META_REFRESH.exec(html);
	if (meta === null) {
		throw new Error('no meta refresh');
	}
	const match = REFRESH_URL.exec(meta[0]);
	if (match === null) {
		throw new Error('no url= in meta refresh');
	}
	return match[1];
};

/** Build the manifest entry for one checked-in stub. */
export const toLegacyRedirect = (lang: Lang, sourceFile: string, html: string): LegacyRedirect => {
	const targetRaw = parseLegacyTarget(html);
	const external = !targetRaw.startsWith(HELP_PREFIX);
	let target = targetRaw;
	if (!external) {
		target = servedUrl(targetRaw);
	}
	return { lang, source: `/${sourceFile}`, target, external };
};

/**
 * The language and docname an internal legacy target points at, or null when
 * the target is external or cannot be mapped to a Help page.
 */
export const internalTargetDocname = (target: string): { lang: Lang; docname: string } | null => {
	let url: URL;
	try {
		url = new URL(target);
	} catch {
		return null;
	}
	if (url.origin !== HELP_ORIGIN) {
		return null;
	}
	const path = url.pathname.slice(1);
	const slash = path.indexOf('/');
	let lang = path;
	let remainder = '';
	if (slash !== -1) {
		lang = path.slice(0, slash);
		remainder = path.slice(slash + 1);
	}
	if (!isLang(lang)) {
		return null;
	}
	if (remainder === '' || remainder.endsWith('/')) {
		return { lang, docname: `${remainder}index` };
	}
	return { lang, docname: remainder };
};

/** Whether a legacy redirect target resolves to a page the site serves. */
export const legacyTargetExists = (target: string): boolean => {
	if (!target.startsWith(HELP_PREFIX)) {
		return true;
	}
	const parsed = internalTargetDocname(target);
	if (parsed === null) {
		return false;
	}
	if (isReservedRoute(parsed.docname)) {
		return true;
	}
	return hasDocname(parsed.lang, parsed.docname);
};

/** Report manifest problems; an empty list means the set is valid. */
export const findRedirectProblems = (
	redirects: readonly LegacyRedirect[],
	realOutputs: ReadonlySet<string>,
): string[] => {
	const problems: string[] = [];
	const sources = new Set<string>();
	const foldedSources = new Map<string, string>();
	for (const redirect of redirects) {
		if (sources.has(redirect.source)) {
			problems.push(`Duplicate legacy redirect source: ${redirect.source}`);
		}
		sources.add(redirect.source);
		if (!redirect.external && redirect.target.endsWith('.html')) {
			problems.push(`Legacy redirect target still ends in .html: ${redirect.source} -> ${redirect.target}`);
		}
		const folded = redirect.source.toLowerCase();
		const previous = foldedSources.get(folded);
		if (previous !== undefined && previous !== redirect.source) {
			problems.push(`Legacy redirect sources differ only by case: ${previous} and ${redirect.source}`);
		}
		foldedSources.set(folded, redirect.source);
		if (realOutputs.has(redirect.source.slice(1))) {
			problems.push(`Legacy redirect source collides with a generated page: ${redirect.source}`);
		}
	}
	return problems;
};
