import { HTML_LANG, REDIRECT_LINK_TEXT, REDIRECT_TITLE_PREFIX, TITLE_SEPARATOR, TITLE_SUFFIX } from '../i18n/ui';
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

/** The build output path for a redirect, relative to the output directory. */
export const redirectOutputFile = (redirect: LegacyRedirect): string => {
	const prefix = `/${redirect.lang}/`;
	if (!redirect.source.startsWith(prefix) || !redirect.source.endsWith('.html')) {
		throw new Error(`Invalid legacy redirect source: ${redirect.source}`);
	}
	return redirect.source.slice(1);
};

/** Render a standalone meta-refresh page with a visible fallback link. */
export const renderRedirectPage = (redirect: LegacyRedirect): string => {
	const target = escapeAttribute(redirect.target);
	const title = `${REDIRECT_TITLE_PREFIX[redirect.lang]}${TITLE_SEPARATOR}${TITLE_SUFFIX[redirect.lang]}`;
	return [
		'<!doctype html>',
		`<html lang="${HTML_LANG[redirect.lang]}">`,
		'\t<head>',
		'\t\t<meta charset="utf-8" />',
		'\t\t<meta name="viewport" content="width=device-width, initial-scale=1" />',
		'\t\t<meta name="robots" content="noindex" />',
		`\t\t<meta http-equiv="refresh" content="0;url=${target}" />`,
		`\t\t<title>${title}</title>`,
		'\t</head>',
		'\t<body>',
		`\t\t<p><a href="${target}">${REDIRECT_LINK_TEXT[redirect.lang]}</a></p>`,
		'\t</body>',
		'</html>',
		'',
	].join('\n');
};

/** Report manifest or output problems; an empty list means the set is valid. */
export const findRedirectProblems = (
	redirects: readonly LegacyRedirect[],
	realOutputs: ReadonlySet<string>,
): string[] => {
	const problems: string[] = [];
	const sources = new Set<string>();
	const outputs = new Set<string>();
	const foldedOutputs = new Map<string, string>();
	for (const redirect of redirects) {
		if (sources.has(redirect.source)) {
			problems.push(`Duplicate legacy redirect source: ${redirect.source}`);
		}
		sources.add(redirect.source);
		if (!redirect.external && redirect.target.endsWith('.html')) {
			problems.push(`Legacy redirect target still ends in .html: ${redirect.source} -> ${redirect.target}`);
		}
		const output = redirectOutputFile(redirect);
		if (outputs.has(output)) {
			problems.push(`Duplicate legacy redirect output: ${output}`);
		}
		outputs.add(output);
		const folded = output.toLowerCase();
		const previous = foldedOutputs.get(folded);
		if (previous !== undefined && previous !== output) {
			problems.push(`Legacy redirect output differs only by case: ${previous} and ${output}`);
		}
		foldedOutputs.set(folded, output);
		if (realOutputs.has(output)) {
			problems.push(`Legacy redirect collides with a generated page: ${output}`);
		}
	}
	return problems;
};

const escapeAttribute = (value: string): string => {
	return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
};
