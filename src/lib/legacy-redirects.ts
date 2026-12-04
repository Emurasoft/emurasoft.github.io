import { servedUrl } from './help-url';
import type { Lang } from './langs';

/** One checked-in legacy flat URL and the page it now redirects to. */
export interface LegacyRedirect {
	lang: Lang;
	source: string;
	target: string;
	external: boolean;
}

const HELP_ORIGIN = 'https://help.emeditor.com/';
const META_REFRESH = /<meta[^>]*http-equiv=["']?refresh["']?[^>]*>/i;
const REFRESH_URL = /url=([^"'\s>]+)/i;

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
	const external = !targetRaw.startsWith(HELP_ORIGIN);
	return {
		lang,
		source: `/${sourceFile}`,
		target: external ? targetRaw : servedUrl(targetRaw),
		external,
	};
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
