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
	ko: 'EmEditor 문서',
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

export const SEARCH_PAGE_TITLE: Record<Lang, string> = {
	en: 'Search',
	ja: '検索',
	ko: '검색',
	'zh-cn': '搜索',
	'zh-tw': '搜尋',
};

export const INDEX_PAGE_TITLE: Record<Lang, string> = {
	en: 'Index',
	ja: '索引',
	ko: '색인',
	'zh-cn': '索引',
	'zh-tw': '索引',
};

export const SEARCH_UNAVAILABLE: Record<Lang, string> = {
	en: 'Search is temporarily unavailable.',
	ja: '検索は一時的に利用できません。',
	ko: '검색을 일시적으로 사용할 수 없습니다.',
	'zh-cn': '搜索暂时不可用。',
	'zh-tw': '搜尋暫時無法使用。',
};

/** The title prefix on a legacy redirect page. */
export const REDIRECT_TITLE_PREFIX: Record<Lang, string> = {
	en: 'Redirecting',
	ja: 'リダイレクト中',
	ko: '리디렉션 중',
	'zh-cn': '正在重定向',
	'zh-tw': '正在重新導向',
};

/** The fallback link text on a legacy redirect page. */
export const REDIRECT_LINK_TEXT: Record<Lang, string> = {
	en: 'Continue',
	ja: '続行',
	ko: '계속',
	'zh-cn': '继续',
	'zh-tw': '繼續',
};
