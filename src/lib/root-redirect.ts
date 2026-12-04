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
