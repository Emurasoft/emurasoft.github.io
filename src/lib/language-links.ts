import { servedHref } from './help-url';
import { LANGS, type Lang } from './langs';
import { getSiteDataSync } from './site';

export interface LanguageLink {
	lang: Lang;
	href: string;
}

/** The same page in every language, falling back to that language's home. */
export function languageLinks(docname: string): LanguageLink[] {
	const links: LanguageLink[] = [];
	for (const lang of LANGS) {
		const site = getSiteDataSync(lang);
		if (site.index.has(docname)) {
			links.push({ lang, href: servedHref(lang, docname) });
		} else {
			links.push({ lang, href: servedHref(lang, 'index') });
		}
	}
	return links;
}
