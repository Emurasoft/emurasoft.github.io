import { canonicalUrl } from './help-url';
import { LANGS, type Lang } from './langs';
import { hasDocname } from './site';

interface TranslationLink {
	lang: Lang;
	href: string;
}

/**
 * The same page in every language that has it, as absolute URLs. Unlike
 * `languageLinks`, missing translations are left out rather than pointed at
 * the language home, because a hreflang alternate must be the same page.
 */
export const translationLinks = (docname: string): TranslationLink[] => {
	return LANGS.filter((lang) => hasDocname(lang, docname)).map((lang) => ({
		lang,
		href: canonicalUrl(lang, docname),
	}));
};

/** The English page for languages a crawler has no better match for. */
export const xDefaultHref = (docname: string): string | null => {
	if (!hasDocname('en', docname)) {
		return null;
	}
	return canonicalUrl('en', docname);
};
