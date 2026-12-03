import type { Lang } from '../lib/langs';

/** The value for the html lang attribute, matching the current Help pages. */
export const HTML_LANG: Record<Lang, string> = {
	en: 'en',
	ja: 'ja',
	ko: 'ko',
	'zh-cn': 'zh-CN',
	'zh-tw': 'zh-TW',
};

/** The suffix after the page H1 in the browser title. */
export const TITLE_SUFFIX: Record<Lang, string> = {
	en: 'EmEditor Help',
	ja: 'EmEditor ヘルプ',
	ko: 'EmEditor 도움말',
	'zh-cn': 'EmEditor 帮助',
	'zh-tw': 'EmEditor 說明',
};
