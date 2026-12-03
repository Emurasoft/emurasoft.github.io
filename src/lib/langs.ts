export const LANGS = ['en', 'ja', 'ko', 'zh-cn', 'zh-tw'] as const;

export type Lang = (typeof LANGS)[number];

/** Languages the site builds. Step 10 expands this to every language in LANGS. */
export const BUILD_LANGS = ['en'] as const;

export function isLang(value: string): value is Lang {
	return LANGS.some((lang) => lang === value);
}

export function isBuildLang(value: string | undefined): value is (typeof BUILD_LANGS)[number] {
	return BUILD_LANGS.some((lang) => lang === value);
}
