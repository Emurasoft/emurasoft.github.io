import { describe, expect, test } from 'bun:test';
import { LANGS } from './langs';
import { getDocnames, getSiteDataSync, hasDocname } from './site';

describe('getDocnames', () => {
	for (const lang of LANGS) {
		test(`matches the ${lang} content index in order`, () => {
			const expected = [...getSiteDataSync(lang).index.keys()];
			expect(getDocnames(lang).list).toEqual(expected);
			for (const docname of expected.slice(0, 5)) {
				expect(hasDocname(lang, docname)).toBe(true);
			}
			expect(hasDocname(lang, 'no-such-help-page')).toBe(false);
		});
	}

	test('caches the same index object per language', () => {
		expect(getDocnames('en')).toBe(getDocnames('en'));
	});
});
