import { describe, expect, test } from 'bun:test';
import { copyrightText } from './footer';
import { LANGS, type Lang } from './langs';

const NOW = new Date('2026-12-02T00:00:00Z');

describe('copyrightText', () => {
	test('matches the expected copyright for every language', () => {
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
