import type { Lang } from './langs';

const COPYRIGHT_TEMPLATES: Record<Lang, string> = {
	en: '© Copyright {year} Emurasoft.',
	ja: '© 著作権 {year} Emurasoft.',
	ko: '© 저작권 {year} Emurasoft.',
	'zh-cn': '© 版权所有 {year} Emurasoft.',
	'zh-tw': '© 版權所有 {year} Emurasoft.',
};

/** The copyright line in the footer. */
export const copyrightText = (lang: Lang, now = new Date()): string => {
	return COPYRIGHT_TEMPLATES[lang].replaceAll('{year}', String(now.getUTCFullYear()));
};
