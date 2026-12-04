import { HTML_LANG, LANGUAGE_NAMES, OG_LOCALE, TITLE_SUFFIX } from '../../src/i18n/ui';
import { LANGS, type Lang } from '../../src/lib/langs';
import { expect, test } from './helpers';

interface HomeCase {
	lang: Lang;
	heading: string;
}

const HOMES: HomeCase[] = [
	{ lang: 'en', heading: 'EmEditor Help' },
	{ lang: 'ja', heading: 'EmEditor ヘルプ' },
	{ lang: 'ko', heading: '엠에디터 도움말' },
	{ lang: 'zh-cn', heading: 'EmEditor 帮助' },
	{ lang: 'zh-tw', heading: 'EmEditor 說明' },
];

for (const home of HOMES) {
	test(`the ${home.lang} home page loads`, async ({ page }) => {
		const response = await page.goto(`/${home.lang}/`);
		expect(response?.status()).toBe(200);
		await expect(page.locator('html')).toHaveAttribute('lang', HTML_LANG[home.lang]);
		await expect(page).toHaveTitle(`${home.heading} – ${TITLE_SUFFIX[home.lang]}`);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			`https://help.emeditor.com/${home.lang}/`,
		);
		await expect(page.locator('.body h1').first()).toHaveText(home.heading);
		await expect(page.locator('.sphinxsidebar')).toHaveCount(1);
		await expect(page.locator('#languageDropdown-title')).toHaveText(LANGUAGE_NAMES[home.lang]);
	});
}

for (const home of HOMES) {
	test(`the ${home.lang} home page declares its translations and preview`, async ({ page }) => {
		await page.goto(`/${home.lang}/`);
		const canonical = `https://help.emeditor.com/${home.lang}/`;
		const fullTitle = `${home.heading} – ${TITLE_SUFFIX[home.lang]}`;
		await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', TITLE_SUFFIX[home.lang]);
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', fullTitle);
		await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', fullTitle);
		await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
		await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
		await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', OG_LOCALE[home.lang]);
		await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(LANGS.length - 1);
		await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
		await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute('content', fullTitle);
		await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute('content', fullTitle);
		await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(LANGS.length + 1);
		await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
			'href',
			'https://help.emeditor.com/en/',
		);
		await expect(page.locator('meta[property^="og:image"]')).toHaveCount(0);
	});
}

test('a page without every translation lists only the languages that have it', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
	const hreflangs = await page
		.locator('link[rel="alternate"][hreflang]')
		.evaluateAll((links) => links.map((link) => link.getAttribute('hreflang')));
	expect(hreflangs).toEqual(['en', 'ja', HTML_LANG['zh-cn'], HTML_LANG['zh-tw'], 'x-default']);
});

interface PageCase {
	lang: Lang;
	path: string;
}

const PAGES: PageCase[] = [
	{ lang: 'en', path: '/en/cmd/' },
	{ lang: 'ja', path: '/ja/cmd/' },
	{ lang: 'en', path: '/en/cmd/csv/align_center' },
	{ lang: 'ja', path: '/ja/cmd/bookmarks/bookmark_toggle' },
	{ lang: 'en', path: '/en/macro/auto_save_prop/enabled' },
	{ lang: 'en', path: '/en/features/active_script' },
];

for (const item of PAGES) {
	test(`${item.path} loads without page errors`, async ({ page }) => {
		const response = await page.goto(item.path);
		expect(response?.status()).toBe(200);
		await expect(page.locator('html')).toHaveAttribute('lang', HTML_LANG[item.lang]);
		await expect(page).toHaveTitle(new RegExp(`– ${TITLE_SUFFIX[item.lang]}$`));
		await expect(page.locator('.body h1').first()).toBeVisible();
		await expect(page.locator('.sphinxsidebar')).toHaveCount(1);
	});
}
