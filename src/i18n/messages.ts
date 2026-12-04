import { LANGS, type Lang } from '../lib/langs';
import en from './en.toml';
import ja from './ja.toml';
import ko from './ko.toml';
import sharedData from './shared.toml';
import type { Messages, RootPage, SharedValues } from './types';
import zhCn from './zh-cn.toml';
import zhTw from './zh-tw.toml';

const asMessages = (value: unknown): Messages => value as Messages;

const asShared = (value: unknown): SharedValues => value as SharedValues;

/** Every language's UI strings, parsed from the TOML files at build time. */
export const MESSAGES: Record<Lang, Messages> = {
	en: asMessages(en),
	ja: asMessages(ja),
	ko: asMessages(ko),
	'zh-cn': asMessages(zhCn),
	'zh-tw': asMessages(zhTw),
};

const SHARED = asShared(sharedData);

/** The separator between the page title and the site name in browser titles. */
export const TITLE_SEPARATOR: string = SHARED.shared.title_separator;

export const ROOT_PAGE: RootPage = SHARED.root;

export const messagesFor = (lang: Lang): Messages => MESSAGES[lang];

/** Build a per-language record by reading one value out of every catalog. */
export const byLang = <T>(pick: (messages: Messages) => T): Record<Lang, T> => {
	const record = {} as Record<Lang, T>;
	for (const lang of LANGS) {
		record[lang] = pick(MESSAGES[lang]);
	}
	return record;
};
