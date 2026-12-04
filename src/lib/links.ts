import type { ContentIndexItem } from './content-index';
import { isExternalHref, servedHref } from './help-url';
import type { Lang } from './langs';
import { resolveToctreeTarget } from './toctree';

interface SplitHref {
	path: string;
	query: string;
	fragment: string;
}

export const resolveHelpLink = (
	fromDocname: string,
	href: string,
	lang: Lang,
	index: Map<string, ContentIndexItem>,
	allowlist?: ReadonlySet<string>,
): string => {
	const trimmed = href.trim();
	if (trimmed === '' || trimmed.startsWith('#') || trimmed.startsWith('/') || isExternalHref(trimmed)) {
		return href;
	}
	const parts = splitHref(trimmed);
	let docname = resolveToctreeTarget(fromDocname, parts.path);
	if (!index.has(docname)) {
		const section = `${docname}/index`;
		if (index.has(section)) {
			docname = section;
		} else if (allowlist !== undefined && allowlist.has(href)) {
			return href;
		} else {
			throw new Error(`Unresolved internal link "${href}" in ${lang}/${fromDocname}.md`);
		}
	}
	return `${servedHref(lang, docname)}${parts.query}${parts.fragment}`;
};

const splitHref = (href: string): SplitHref => {
	let path = href;
	let fragment = '';
	const hash = path.indexOf('#');
	if (hash >= 0) {
		fragment = path.slice(hash);
		path = path.slice(0, hash);
	}
	let query = '';
	const question = path.indexOf('?');
	if (question >= 0) {
		query = path.slice(question);
		path = path.slice(0, question);
	}
	return { path, query, fragment };
};
