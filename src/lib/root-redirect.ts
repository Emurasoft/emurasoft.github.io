/*
 * Root-language selection for the Help site. `ROOT_REDIRECTS` is the exact
 * browser-language map emitted into the static root page and compared against
 * the Sphinx baseline, so its keys are fixed. `acceptLanguageTarget` is the
 * server-side decision the Worker uses for `/`, and it also accepts regional
 * tags the static map does not list.
 */

/** Browser language to Help language prefix, matching the Sphinx root page. */
export const ROOT_REDIRECTS: Readonly<Record<string, string>> = {
	ja: '/ja/',
	'ja-JP': '/ja/',
	ko: '/ko/',
	zh: '/zh-cn/',
	'zh-cn': '/zh-cn/',
	'zh-hans': '/zh-cn/',
	'zh-tw': '/zh-tw/',
	'zh-hant': '/zh-tw/',
};

export const DEFAULT_ROOT_REDIRECT = '/en/';

export const rootRedirectTarget = (language: string | undefined): string => {
	if (language === undefined) {
		return DEFAULT_ROOT_REDIRECT;
	}
	return ROOT_REDIRECTS[language] ?? DEFAULT_ROOT_REDIRECT;
};

const TRADITIONAL_CHINESE_SUBTAGS = new Set(['hant', 'tw', 'hk', 'mo']);
const QUALITY_PARAMETER = /^\s*q\s*=\s*(.*)$/i;

/** Map one BCP 47 language tag to a Help language prefix, or null when the Help does not serve it. */
const langTagTarget = (tag: string): string | null => {
	const [primary, second] = tag.trim().toLowerCase().split('-');
	if (primary === 'ja') {
		return '/ja/';
	}
	if (primary === 'ko') {
		return '/ko/';
	}
	if (primary === 'en') {
		return '/en/';
	}
	if (primary === 'zh') {
		if (TRADITIONAL_CHINESE_SUBTAGS.has(second)) {
			return '/zh-tw/';
		}
		return '/zh-cn/';
	}
	return null;
};

interface LanguagePreference {
	tag: string;
	quality: number;
	order: number;
}

const parsePreference = (entry: string, order: number): LanguagePreference | null => {
	const [rawTag, ...parameters] = entry.split(';');
	const tag = rawTag.trim();
	if (tag === '') {
		return null;
	}
	let quality = 1;
	for (const parameter of parameters) {
		const match = QUALITY_PARAMETER.exec(parameter);
		if (match === null) {
			continue;
		}
		const parsed = Number.parseFloat(match[1].trim());
		if (Number.isFinite(parsed)) {
			quality = parsed;
		}
		break;
	}
	if (quality <= 0) {
		return null;
	}
	return { tag, quality, order };
};

/** Resolve an Accept-Language header to the Help language its visitor prefers most. */
export const acceptLanguageTarget = (header: string | null | undefined): string => {
	if (header === null || header === undefined || header.trim() === '') {
		return DEFAULT_ROOT_REDIRECT;
	}
	const preferences: LanguagePreference[] = [];
	let order = 0;
	for (const entry of header.split(',')) {
		const preference = parsePreference(entry, order);
		if (preference !== null) {
			preferences.push(preference);
		}
		order += 1;
	}
	preferences.sort((left, right) => {
		if (left.quality !== right.quality) {
			return right.quality - left.quality;
		}
		return left.order - right.order;
	});
	for (const preference of preferences) {
		const target = langTagTarget(preference.tag);
		if (target !== null) {
			return target;
		}
	}
	return DEFAULT_ROOT_REDIRECT;
};
