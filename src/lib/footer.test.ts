import { describe, expect, test } from 'bun:test';
import { copyrightText, footerText, footerTextFromDate } from './footer';
import { LANGS, type Lang } from './langs';

const NOW = new Date('2026-12-02T00:00:00Z');

describe('footerTextFromDate', () => {
	test('formats the date in every language', () => {
		const expected: Record<Lang, string> = {
			en: '© Copyright 2026 Emurasoft. Last updated on Oct 06, 2026.',
			ja: '© 著作権 2026 Emurasoft. 最終更新: 2026年10月06日',
			ko: '© 저작권 2026 Emurasoft. 최종 업데이트: 2026년 10월 06일',
			'zh-cn': '© 版权所有 2026 Emurasoft. 最后更新于 2026 年 10 月 06 日.',
			'zh-tw': '© 版權所有 2026 Emurasoft. 最後更新於 2026 年 10 月 06 日。',
		};
		for (const lang of LANGS) {
			expect(footerTextFromDate(lang, '2026-10-06T07:49:59Z', NOW)).toBe(expected[lang]);
		}
	});

	test('pads single-digit months and days', () => {
		expect(footerTextFromDate('ja', '2025-03-04T00:00:00Z', NOW)).toBe(
			'© 著作権 2026 Emurasoft. 最終更新: 2025年03月04日',
		);
		expect(footerTextFromDate('ko', '2023-08-02T00:00:00Z', NOW)).toBe(
			'© 저작권 2026 Emurasoft. 최종 업데이트: 2023년 08월 02일',
		);
	});

	test('uses the UTC year for the copyright', () => {
		expect(footerTextFromDate('en', '2023-11-28T00:00:00Z', new Date('2027-01-01T00:00:00Z'))).toBe(
			'© Copyright 2027 Emurasoft. Last updated on Nov 28, 2023.',
		);
	});

	test('reads the date prefix from a full timestamp', () => {
		expect(footerTextFromDate('en', '2026-10-06T07:49:59Z', NOW)).toBe(
			'© Copyright 2026 Emurasoft. Last updated on Oct 06, 2026.',
		);
	});
});

describe('footerText', () => {
	test('formats the page date from Git', async () => {
		const text = await footerText('en', 'about/index', NOW);
		expect(text).toMatch(/^© Copyright \d{4} Emurasoft\. Last updated on [A-Z][a-z]{2} \d{2}, \d{4}\.$/);
	});

	test('throws when the docname has no Git date', async () => {
		let message = '';
		try {
			await footerText('en', 'no/such/page', NOW);
		} catch (error) {
			message = error instanceof Error ? error.message : String(error);
		}
		expect(message).toBe('Missing Git date for en/no/such/page. Commit the file or stage it first.');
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
