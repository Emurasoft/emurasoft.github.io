export const LANGS = ['en', 'ja', 'ko', 'zh-cn', 'zh-tw'] as const;

export type Lang = (typeof LANGS)[number];

export const isLang = (value: string): value is Lang => {
	return LANGS.some((lang) => lang === value);
};
