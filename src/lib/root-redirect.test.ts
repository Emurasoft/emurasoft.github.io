import { describe, expect, test } from 'bun:test';
import { acceptLanguageTarget } from './root-redirect';

describe('acceptLanguageTarget', () => {
	test('falls back to English for a missing or empty header', () => {
		expect(acceptLanguageTarget(null)).toBe('/en/');
		expect(acceptLanguageTarget(undefined)).toBe('/en/');
		expect(acceptLanguageTarget('')).toBe('/en/');
		expect(acceptLanguageTarget('   ')).toBe('/en/');
	});

	test('maps exact and regional language tags', () => {
		const cases: [string, string][] = [
			['ja', '/ja/'],
			['ja-JP', '/ja/'],
			['ja-JP-mac', '/ja/'],
			['ko', '/ko/'],
			['ko-KR', '/ko/'],
			['en', '/en/'],
			['en-GB', '/en/'],
			['zh', '/zh-cn/'],
			['zh-cn', '/zh-cn/'],
			['zh-CN', '/zh-cn/'],
			['zh-hans', '/zh-cn/'],
			['zh-Hans-CN', '/zh-cn/'],
			['zh-SG', '/zh-cn/'],
			['zh-tw', '/zh-tw/'],
			['zh-TW', '/zh-tw/'],
			['zh-hant', '/zh-tw/'],
			['zh-Hant-HK', '/zh-tw/'],
			['zh-HK', '/zh-tw/'],
			['zh-MO', '/zh-tw/'],
		];
		for (const [header, target] of cases) {
			expect(acceptLanguageTarget(header)).toBe(target);
		}
	});

	test('matches tags without regard to case', () => {
		expect(acceptLanguageTarget('JA-jp')).toBe('/ja/');
		expect(acceptLanguageTarget('ZH-hant')).toBe('/zh-tw/');
	});

	test('picks the highest weighted supported language', () => {
		expect(acceptLanguageTarget('fr;q=1, ja;q=0.5')).toBe('/ja/');
		expect(acceptLanguageTarget('ja;q=0.5, zh-CN;q=0.9')).toBe('/zh-cn/');
		expect(acceptLanguageTarget('en;q=0.9, ja;q=0.8')).toBe('/en/');
		expect(acceptLanguageTarget('fr-FR, de;q=0.9, ko;q=0.1')).toBe('/ko/');
	});

	test('uses the header order for equal weights', () => {
		expect(acceptLanguageTarget('ja;q=0.8, ko;q=0.8')).toBe('/ja/');
		expect(acceptLanguageTarget('ko;q=0.8, ja;q=0.8')).toBe('/ko/');
	});

	test('ignores entries with zero quality', () => {
		expect(acceptLanguageTarget('ja;q=0')).toBe('/en/');
		expect(acceptLanguageTarget('ja;q=0, ko;q=0.5')).toBe('/ko/');
	});

	test('ignores the wildcard and unparseable entries', () => {
		expect(acceptLanguageTarget('*')).toBe('/en/');
		expect(acceptLanguageTarget(';;;, ,')).toBe('/en/');
		expect(acceptLanguageTarget('ja-JP;q=0.7;foo=bar')).toBe('/ja/');
	});

	test('treats a malformed quality value as the default weight', () => {
		expect(acceptLanguageTarget('ja;q=bogus')).toBe('/ja/');
		expect(acceptLanguageTarget('ja;q=')).toBe('/ja/');
	});
});
