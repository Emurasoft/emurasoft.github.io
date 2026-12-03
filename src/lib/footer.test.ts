import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { copyrightText, footerText } from './footer';
import { LANGS, type Lang } from './langs';

interface LocalizedFooter {
	homeFooterText: string;
}

const localized = JSON.parse(
	readFileSync(resolve(process.cwd(), 'tests/fixtures/baseline/localized.json'), 'utf8'),
) as Record<Lang, LocalizedFooter>;
const NOW = new Date('2026-12-02T00:00:00Z');

describe('footerText', () => {
	test('matches every localized home footer', () => {
		for (const lang of LANGS) {
			expect(footerText(lang, 'index', NOW)).toBe(localized[lang].homeFooterText);
		}
	});

	test('pads single-digit months and days in every language', () => {
		const cases: { lang: Lang; docname: string; expected: string }[] = [
			{ lang: 'en', docname: 'about/index', expected: '© Copyright 2026 Emurasoft. Last updated on Oct 06, 2026.' },
			{ lang: 'ja', docname: 'cmd/index', expected: '© 著作権 2026 Emurasoft. 最終更新: 2025年03月04日' },
			{ lang: 'ko', docname: 'cmd/diff/index', expected: '© 저작권 2026 Emurasoft. 최종 업데이트: 2023년 08월 02일' },
			{
				lang: 'zh-cn',
				docname: 'about/index',
				expected: '© 版权所有 2026 Emurasoft. 最后更新于 2026 年 10 月 06 日.',
			},
			{
				lang: 'zh-tw',
				docname: 'about/index',
				expected: '© 版權所有 2026 Emurasoft. 最後更新於 2026 年 10 月 06 日。',
			},
		];
		for (const item of cases) {
			expect(footerText(item.lang, item.docname, NOW)).toBe(item.expected);
		}
	});

	test('uses the UTC year for the copyright', () => {
		expect(footerText('en', 'index', new Date('2027-01-01T00:00:00Z'))).toBe(
			'© Copyright 2027 Emurasoft. Last updated on Nov 28, 2023.',
		);
	});

	test('throws when the page has no lastmod date', () => {
		expect(() => footerText('en', 'no/such/page', NOW)).toThrow('Missing lastmod date for en/no/such/page');
	});

	test('reads the date prefix from a full timestamp', () => {
		expect(footerText('en', 'about/index', NOW)).toBe('© Copyright 2026 Emurasoft. Last updated on Oct 06, 2026.');
	});
});

describe('copyrightText', () => {
	test('matches the baseline copyright for every language', () => {
		const expected: Record<Lang, string> = {
			en: '© Copyright 2026 Emurasoft.',
			ja: '© 著作権 2026 Emurasoft.',
			ko: '© 저작권 2026 Emurasoft.',
			'zh-cn': '© 版权所有 2026 Emurasoft.',
			'zh-tw': '© 版權所有 2026 Emurasoft.',
		};
		for (const lang of LANGS) {
			expect(copyrightText(lang, NOW)).toBe(expected[lang]);
		}
	});

	test('uses the UTC year', () => {
		expect(copyrightText('en', new Date('2027-01-01T00:00:00Z'))).toBe('© Copyright 2027 Emurasoft.');
	});
});
