import { defineMdastPlugin } from 'satteri';
import { isExternalHref } from '../help-url';
import type { Lang } from '../langs';
import { helpPageInfo, imageFileExists, loadAllowlist } from './context';

/**
 * Resolve a relative path to the served `_images` URL when the file exists in
 * `public/<lang>/_images`. Returns null for anything else.
 */
export const imageAssetUrl = (path: string, lang: Lang, imageExists: (basename: string) => boolean): string | null => {
	const trimmed = path.trim();
	if (trimmed === '' || trimmed.startsWith('/') || trimmed.startsWith('#') || isExternalHref(trimmed)) {
		return null;
	}
	const { path: bare, suffix } = splitSuffix(trimmed);
	const basename = basenameOf(bare);
	if (basename === '' || !basename.includes('.') || basename.endsWith('.md') || !imageExists(basename)) {
		return null;
	}
	return `/${lang}/_images/${basename}${suffix}`;
};

/**
 * The basename of a served `_images` URL for the given language, or null for
 * anything else. Accepts both the rewritten relative images and an author's
 * root-absolute image in the page's own language.
 */
export const servedImageBasename = (src: string, lang: Lang): string | null => {
	const { path } = splitSuffix(src.trim());
	const prefix = `/${lang}/_images/`;
	if (!path.startsWith(prefix)) {
		return null;
	}
	const raw = path.slice(prefix.length);
	if (raw === '' || raw.includes('/')) {
		return null;
	}
	return basenameOf(raw);
};

/**
 * Rewrite a Markdown image source to the served `_images` URL. Images that
 * are missing from `public/<lang>/_images` fail unless allowlisted.
 */
export const rewriteImageUrl = (
	src: string,
	lang: Lang,
	docname: string,
	allowlist: ReadonlySet<string>,
	imageExists: (basename: string) => boolean,
): string => {
	const trimmed = src.trim();
	if (trimmed === '' || trimmed.startsWith('/') || trimmed.startsWith('#') || isExternalHref(trimmed)) {
		return src;
	}
	const asset = imageAssetUrl(trimmed, lang, imageExists);
	if (asset !== null) {
		return asset;
	}
	if (allowlist.has(src) || allowlist.has(trimmed)) {
		return src;
	}
	throw new Error(`Unresolved internal image "${src}" in ${lang}/${docname}.md`);
};

/**
 * Runs before Sätteri's collect-images plugin. Rewriting to a root-absolute
 * URL keeps Astro from emitting an import for a path relative to the page.
 */
export const helpImagesPlugin = defineMdastPlugin({
	name: 'help-images',
	image(node, ctx) {
		const page = helpPageInfo(ctx.fileURL);
		if (page === null) {
			return;
		}
		const allowlist = loadAllowlist();
		const rewritten = rewriteImageUrl(node.url, page.lang, page.docname, allowlist, (basename) =>
			imageFileExists(page.lang, basename),
		);
		if (rewritten !== node.url) {
			ctx.setField(node, 'url', rewritten);
		}
	},
});

const splitSuffix = (src: string): { path: string; suffix: string } => {
	let path = src;
	let suffix = '';
	const hash = path.indexOf('#');
	if (hash >= 0) {
		suffix = path.slice(hash);
		path = path.slice(0, hash);
	}
	const question = path.indexOf('?');
	if (question >= 0) {
		suffix = path.slice(question) + suffix;
		path = path.slice(0, question);
	}
	return { path, suffix };
};

const basenameOf = (path: string): string => {
	const slash = path.lastIndexOf('/');
	const raw = slash >= 0 ? path.slice(slash + 1) : path;
	try {
		return decodeURIComponent(raw);
	} catch {
		return raw;
	}
};
