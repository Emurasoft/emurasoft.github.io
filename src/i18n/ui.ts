import type { Lang } from '../lib/langs';
import type { ThemeMode } from '../lib/theme';

/** The value for the html lang attribute, matching the current Help pages. */
export const HTML_LANG: Record<Lang, string> = {
	en: 'en',
	ja: 'ja',
	ko: 'ko',
	'zh-cn': 'zh-CN',
	'zh-tw': 'zh-TW',
};

/** The separator between the page title and the site name in browser titles. */
export const TITLE_SEPARATOR = ' – ';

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

/** The initial label for the theme toggle before the page script runs. */
export const THEME_TOGGLE_LABEL: Record<Lang, string> = {
	en: 'Switch color mode',
	ja: 'カラーモードを切り替え',
	ko: '색 모드 전환',
	'zh-cn': '切换颜色模式',
	'zh-tw': '切換顏色模式',
};

/** The current mode and the next action, announced by the theme toggle. */
export const THEME_MODE_LABELS: Record<Lang, Record<ThemeMode, string>> = {
	en: {
		light: 'Color mode: Light. Switch to dark.',
		dark: 'Color mode: Dark. Switch to darkest.',
		darkest: 'Color mode: Darkest. Switch to light.',
	},
	ja: {
		light: 'カラーモード: ライト。ダークに切り替え。',
		dark: 'カラーモード: ダーク。最も暗いモードに切り替え。',
		darkest: 'カラーモード: 最も暗いモード。ライトに切り替え。',
	},
	ko: {
		light: '색 모드: 라이트. 다크로 전환.',
		dark: '색 모드: 다크. 가장 어두운 모드로 전환.',
		darkest: '색 모드: 가장 어두운 모드. 라이트로 전환.',
	},
	'zh-cn': {
		light: '颜色模式：浅色。切换到深色。',
		dark: '颜色模式：深色。切换到极暗。',
		darkest: '颜色模式：极暗。切换到浅色。',
	},
	'zh-tw': {
		light: '顏色模式：淺色。切換到深色。',
		dark: '顏色模式：深色。切換到極暗。',
		darkest: '顏色模式：極暗。切換到淺色。',
	},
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

/** The accessible name of the breadcrumb navigation region. */
export const BREADCRUMB_LABEL: Record<Lang, string> = {
	en: 'Breadcrumb',
	ja: 'パンくずリスト',
	ko: '이동 경로',
	'zh-cn': '面包屑导航',
	'zh-tw': '麵包屑導覽',
};

/** The accessible name of the page-contents navigation region. */
export const PAGE_CONTENTS_LABEL: Record<Lang, string> = {
	en: 'Page contents',
	ja: 'ページ内容',
	ko: '페이지 내용',
	'zh-cn': '页面内容',
	'zh-tw': '頁面內容',
};

/** The label of the first link, which moves keyboard focus to the main content. */
export const SKIP_TO_CONTENT_LABEL: Record<Lang, string> = {
	en: 'Skip to content',
	ja: 'コンテンツへスキップ',
	ko: '본문으로 건너뛰기',
	'zh-cn': '跳转到主要内容',
	'zh-tw': '跳至主要內容',
};

/** The accessible name of the previous and next topic region. */
export const TOPIC_NAV_LABEL: Record<Lang, string> = {
	en: 'Topic navigation',
	ja: 'トピックナビゲーション',
	ko: '항목 탐색',
	'zh-cn': '主题导航',
	'zh-tw': '主題導覽',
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

export const SEARCH_PAGE_PLACEHOLDER: Record<Lang, string> = {
	en: 'Search the Help',
	ja: 'ヘルプを検索',
	ko: '도움말 검색',
	'zh-cn': '搜索帮助',
	'zh-tw': '搜尋說明',
};

export const SEARCH_STATUS_LOADING: Record<Lang, string> = {
	en: 'Searching…',
	ja: '検索中…',
	ko: '검색 중…',
	'zh-cn': '正在搜索…',
	'zh-tw': '正在搜尋…',
};

export const SEARCH_STATUS_NO_RESULTS: Record<Lang, string> = {
	en: 'No results for “{query}”.',
	ja: '「{query}」の結果はありません。',
	ko: '“{query}”에 대한 결과가 없습니다.',
	'zh-cn': '未找到“{query}”的结果。',
	'zh-tw': '找不到「{query}」的結果。',
};

export const SEARCH_STATUS_RESULTS: Record<Lang, string> = {
	en: '{count} results for “{query}”',
	ja: '「{query}」の結果 {count} 件',
	ko: '“{query}” 결과 {count}개',
	'zh-cn': '“{query}”的搜索结果：{count} 条',
	'zh-tw': '「{query}」的搜尋結果：{count} 筆',
};

export const SEARCH_STATUS_TRUNCATED: Record<Lang, string> = {
	en: 'Showing the first {shown} of {total} results for “{query}”',
	ja: '「{query}」の結果 {total} 件のうち最初の {shown} 件を表示',
	ko: '“{query}” 결과 {total}개 중 처음 {shown}개 표시',
	'zh-cn': '显示“{query}”的 {total} 条结果中的前 {shown} 条',
	'zh-tw': '顯示「{query}」的 {total} 筆結果中的前 {shown} 筆',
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
