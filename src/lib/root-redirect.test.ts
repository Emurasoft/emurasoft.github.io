import { describe, expect, test } from 'bun:test';
import { DEFAULT_ROOT_REDIRECT, ROOT_REDIRECTS, rootRedirectTarget } from './root-redirect';

describe('rootRedirectTarget', () => {
	test('maps every baseline browser language', () => {
		const expected: Record<string, string> = {
			ja: '/ja/',
			'ja-JP': '/ja/',
			ko: '/ko/',
			zh: '/zh-cn/',
			'zh-cn': '/zh-cn/',
			'zh-hans': '/zh-cn/',
			'zh-tw': '/zh-tw/',
			'zh-hant': '/zh-tw/',
		};
		expect(ROOT_REDIRECTS).toEqual(expected);
		for (const [language, target] of Object.entries(expected)) {
			expect(rootRedirectTarget(language)).toBe(target);
		}
	});

	test('falls back to English for an unknown or missing language', () => {
		expect(DEFAULT_ROOT_REDIRECT).toBe('/en/');
		expect(rootRedirectTarget('fr')).toBe('/en/');
		expect(rootRedirectTarget(undefined)).toBe('/en/');
	});
});
