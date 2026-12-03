import { existsSync, readFileSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSubstitutionLabels, readVersion, type SubstitutionLabels } from '../../i18n/substitutions';
import type { ContentIndexItem } from '../content-index';
import { isBuildLang, isLang, type Lang } from '../langs';
import { getSiteDataSync } from '../site';
import type { ParsedToctrees } from '../toctree';

export interface HelpPageInfo {
	lang: Lang;
	docname: string;
	sourcePath: string;
}

export interface HelpTransformContext {
	page: HelpPageInfo;
	index: Map<string, ContentIndexItem>;
	pages: Map<string, ParsedToctrees>;
	version: string;
	labels: SubstitutionLabels;
	allowlist: ReadonlySet<string>;
	imageExists: (basename: string) => boolean;
}

const CONTENT_ROOT = resolve(process.cwd(), 'src/content/help');
const ALLOWLIST_PATH = resolve(process.cwd(), 'src/data/link-allowlist.json');

let allowlist: ReadonlySet<string> | null = null;
let version: string | null = null;

/** The Help page a file URL belongs to, or null outside the content root. */
export function helpPageInfo(fileURL: URL | undefined): HelpPageInfo | null {
	if (fileURL === undefined) {
		return null;
	}
	const path = fileURLToPath(fileURL);
	const relativePath = relative(CONTENT_ROOT, path);
	if (relativePath === '' || relativePath.startsWith('..') || isAbsolute(relativePath)) {
		return null;
	}
	const parts = relativePath.replaceAll('\\', '/').split('/');
	if (parts.length < 2) {
		return null;
	}
	const lang = parts[0];
	if (!isLang(lang)) {
		return null;
	}
	const file = parts[parts.length - 1];
	if (!file.endsWith('.md')) {
		return null;
	}
	const docname = parts.slice(1).join('/').replace(/\.md$/, '');
	return { lang, docname, sourcePath: `${lang}/${docname}.md` };
}

/**
 * Build the transform context for a Help page. Astro bundles every content
 * entry, so pages in languages this build does not render get no context and
 * skip the full transform.
 */
export function createHelpContext(fileURL: URL | undefined): HelpTransformContext | null {
	const page = helpPageInfo(fileURL);
	if (page === null || !isBuildLang(page.lang)) {
		return null;
	}
	const site = getSiteDataSync(page.lang);
	return {
		page,
		index: site.index,
		pages: site.pages,
		version: readHelpVersion(),
		labels: getSubstitutionLabels(page.lang),
		allowlist: loadAllowlist(),
		imageExists: (basename) => imageFileExists(page.lang, basename),
	};
}

export function loadAllowlist(): ReadonlySet<string> {
	if (allowlist !== null) {
		return allowlist;
	}
	const parsed: unknown = JSON.parse(readFileSync(ALLOWLIST_PATH, 'utf8'));
	if (!Array.isArray(parsed) || !parsed.every((item) => typeof item === 'string')) {
		throw new Error(`Invalid link allowlist: ${ALLOWLIST_PATH}`);
	}
	allowlist = new Set(parsed);
	return allowlist;
}

export function imageFileExists(lang: Lang, basename: string): boolean {
	return existsSync(resolve(process.cwd(), 'public', lang, '_images', basename));
}

function readHelpVersion(): string {
	if (version === null) {
		version = readVersion('version');
	}
	return version;
}
