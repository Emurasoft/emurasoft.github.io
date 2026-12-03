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

export const LANGUAGE_NAMES: Record<Lang, string> = {
	en: 'English',
	ja: '日本語',
	ko: '한국어',
	'zh-cn': '简体中文',
	'zh-tw': '繁體中文',
};

export const PREVIOUS_TOPIC_LABEL: Record<Lang, string> = {
	en: 'Previous topic',
	ja: '前のトピックへ',
	ko: '이전 항목',
	'zh-cn': '上一主题',
	'zh-tw': '上個主題',
};

export const NEXT_TOPIC_LABEL: Record<Lang, string> = {
	en: 'Next topic',
	ja: '次のトピックへ',
	ko: '다음 항목',
	'zh-cn': '下一主题',
	'zh-tw': '下個主題',
};

export const SEARCH_PLACEHOLDER: Record<Lang, string> = {
	en: 'Search',
	ja: '検索',
	ko: '이동',
	'zh-cn': '',
	'zh-tw': '',
};

export const SEARCH_LABEL: Record<Lang, string> = {
	en: 'Quick search',
	ja: 'クイック検索',
	ko: '빠른 검색',
	'zh-cn': '快速搜索',
	'zh-tw': '快速搜尋',
};

export const SEARCH_BUTTON: Record<Lang, string> = {
	en: 'Search',
	ja: '検索',
	ko: '검색',
	'zh-cn': '搜索',
	'zh-tw': '搜尋',
};
