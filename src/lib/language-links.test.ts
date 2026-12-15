import { describe, expect, test } from 'bun:test';
import { languageLinks } from './language-links';
import { LANGS } from './langs';

describe('languageLinks', () => {
	test('returns every language in order, using the page where it exists', () => {
		const links = languageLinks('about/index');
		expect(links.map((link) => link.lang)).toEqual([...LANGS]);
		expect(links).toEqual([
			{ lang: 'en', href: '/en/about/' },
			{ lang: 'ja', href: '/ja/about/' },
			{ lang: 'ko', href: '/ko/about/' },
			{ lang: 'zh-cn', href: '/zh-cn/about/' },
			{ lang: 'zh-tw', href: '/zh-tw/about/' },
		]);
	});

	test('falls back to the language home for a page that only some languages have', () => {
		const links = languageLinks('about/thirdPartyLicenses');
		expect(links[0].href).toBe('/en/about/thirdPartyLicenses');
		expect(links[1].href).toBe('/ja/about/thirdPartyLicenses');
	});

	test('keeps the section index path for a page in every language', () => {
		const links = languageLinks('cmd/index');
		expect(links[0].href).toBe('/en/cmd/');
		expect(links[1].href).toBe('/ja/cmd/');
	});

	test('keeps the generated search and genindex routes in every language', () => {
		for (const docname of ['search', 'genindex']) {
			const links = languageLinks(docname);
			expect(links.map((link) => link.href)).toEqual(LANGS.map((lang) => `/${lang}/${docname}`));
		}
	});
});
