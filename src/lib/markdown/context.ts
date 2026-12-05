import { existsSync } from 'node:fs';
import { isAbsolute, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getSubstitutionLabels, readVersion, type SubstitutionLabels } from '../../i18n/substitutions';
import type { ContentIndexItem } from '../content-index';
import { isLang, type Lang } from '../langs';
import { loadAllowlist } from '../link-allowlist';
import { getSiteDataSync } from '../site';
import type { ParsedToctrees } from '../toctree';
import { imageFilePath, imageFileSize, type ImageSize } from './image-size';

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
	imageSize: (basename: string) => ImageSize;
}

const CONTENT_ROOT = resolve(process.cwd(), 'src/content/help');

let version: string | null = null;

/** The Help page a file URL belongs to, or null outside the content root. */
export const helpPageInfo = (fileURL: URL | undefined): HelpPageInfo | null => {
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
};

/** Build the transform context for a Help page, or null outside the content root. */
export const createHelpContext = (fileURL: URL | undefined): HelpTransformContext | null => {
	const page = helpPageInfo(fileURL);
	if (page === null) {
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
		imageSize: (basename) => imageFileSize(page.lang, basename),
	};
};

/** Build the transform context for a Help page, failing when the file is outside the content root. */
export const requireHelpContext = (fileURL: URL): HelpTransformContext => {
	const context = createHelpContext(fileURL);
	if (context === null) {
		throw new Error(`Help context is unavailable for ${fileURL.href}`);
	}
	return context;
};

export const imageFileExists = (lang: Lang, basename: string): boolean => {
	return existsSync(imageFilePath(lang, basename));
};

const readHelpVersion = (): string => {
	if (version === null) {
		version = readVersion('version');
	}
	return version;
};
