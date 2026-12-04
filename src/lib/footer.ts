import { lastmodFor } from './git-dates';
import type { Lang } from './langs';

const FOOTER_TEMPLATES: Record<Lang, string> = {
	en: '© Copyright {year} Emurasoft. Last updated on {date}.',
	ja: '© 著作権 {year} Emurasoft. 最終更新: {date}',
	ko: '© 저작권 {year} Emurasoft. 최종 업데이트: {date}',
	'zh-cn': '© 版权所有 {year} Emurasoft. 最后更新于 {date}.',
	'zh-tw': '© 版權所有 {year} Emurasoft. 最後更新於 {date}。',
};

const COPYRIGHT_TEMPLATES: Record<Lang, string> = {
	en: '© Copyright {year} Emurasoft.',
	ja: '© 著作権 {year} Emurasoft.',
	ko: '© 저작권 {year} Emurasoft.',
	'zh-cn': '© 版权所有 {year} Emurasoft.',
	'zh-tw': '© 版權所有 {year} Emurasoft.',
};

const ENGLISH_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The footer text with the build year and the page's last-updated date. */
export const footerText = async (lang: Lang, docname: string, now = new Date()): Promise<string> => {
	return footerTextFromDate(lang, await lastmodFor(lang, docname), now);
};

/** Format a Git timestamp (`YYYY-MM-DDTHH:MM:SSZ`) as the localized footer line. */
export const footerTextFromDate = (lang: Lang, timestamp: string, now = new Date()): string => {
	const date = timestamp.slice(0, 10);
	return FOOTER_TEMPLATES[lang]
		.replaceAll('{year}', String(now.getUTCFullYear()))
		.replaceAll('{date}', formatDate(lang, date));
};

/** The copyright line for generated pages that have no last-updated date. */
export const copyrightText = (lang: Lang, now = new Date()): string => {
	return COPYRIGHT_TEMPLATES[lang].replaceAll('{year}', String(now.getUTCFullYear()));
};

const formatDate = (lang: Lang, date: string): string => {
	const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
	if (match === null) {
		throw new Error(`Invalid lastmod date for ${lang}: ${date}`);
	}
	const year = match[1];
	const month = match[2];
	const day = match[3];
	if (lang === 'en') {
		return `${ENGLISH_MONTHS[Number(month) - 1]} ${day}, ${year}`;
	}
	if (lang === 'ja') {
		return `${year}年${month}月${day}日`;
	}
	if (lang === 'ko') {
		return `${year}년 ${month}월 ${day}일`;
	}
	return `${year} 年 ${month} 月 ${day} 日`;
};
