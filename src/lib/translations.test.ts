import { describe, expect, test } from 'bun:test';
import { translationLinks, xDefaultHref } from './translations';

describe('translationLinks', () => {
	test('returns every language that has the page', () => {
		expect(translationLinks('cmd/diff/compare_bookmark')).toEqual([
			{ lang: 'en', href: 'https://help.emeditor.com/en/cmd/diff/compare_bookmark' },
			{ lang: 'ja', href: 'https://help.emeditor.com/ja/cmd/diff/compare_bookmark' },
			{ lang: 'ko', href: 'https://help.emeditor.com/ko/cmd/diff/compare_bookmark' },
			{ lang: 'zh-cn', href: 'https://help.emeditor.com/zh-cn/cmd/diff/compare_bookmark' },
			{ lang: 'zh-tw', href: 'https://help.emeditor.com/zh-tw/cmd/diff/compare_bookmark' },
		]);
	});

	test('leaves out languages without the page', () => {
		expect(translationLinks('history/v20_0')).toEqual([
			{ lang: 'en', href: 'https://help.emeditor.com/en/history/v20_0' },
			{ lang: 'ja', href: 'https://help.emeditor.com/ja/history/v20_0' },
			{ lang: 'zh-cn', href: 'https://help.emeditor.com/zh-cn/history/v20_0' },
			{ lang: 'zh-tw', href: 'https://help.emeditor.com/zh-tw/history/v20_0' },
		]);
	});

	test('returns nothing for an unknown page', () => {
		expect(translationLinks('cmd/missing/page')).toEqual([]);
	});

	test('returns nothing for a reserved route', () => {
		expect(translationLinks('search')).toEqual([]);
	});
});

describe('xDefaultHref', () => {
	test('points at the English page', () => {
		expect(xDefaultHref('cmd/diff/compare_bookmark')).toBe('https://help.emeditor.com/en/cmd/diff/compare_bookmark');
	});

	test('is null when English lacks the page', () => {
		expect(xDefaultHref('cmd/edit/adjust_column')).toBeNull();
	});

	test('is null for an unknown page', () => {
		expect(xDefaultHref('cmd/missing/page')).toBeNull();
	});
});
