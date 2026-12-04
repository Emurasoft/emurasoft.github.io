import { RESERVED_ROUTES, servedHref } from './help-url';
import { LANGS, type Lang } from './langs';
import { hasDocname } from './site';

const isReserved = (docname: string): boolean => {
	return RESERVED_ROUTES.some((route) => route === docname);
};

export interface LanguageLink {
	lang: Lang;
	href: string;
}

/** The same page in every language, falling back to that language's home. */
export const languageLinks = (docname: string): LanguageLink[] => {
	if (isReserved(docname)) {
		return LANGS.map((lang) => ({ lang, href: servedHref(lang, docname) }));
	}
	const links: LanguageLink[] = [];
	for (const lang of LANGS) {
		if (hasDocname(lang, docname)) {
			links.push({ lang, href: servedHref(lang, docname) });
		} else {
			links.push({ lang, href: servedHref(lang, 'index') });
		}
	}
	return links;
};
