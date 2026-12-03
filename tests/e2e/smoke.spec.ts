import { HTML_LANG, LANGUAGE_NAMES, TITLE_SUFFIX } from '../../src/i18n/ui';
import type { Lang } from '../../src/lib/langs';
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
		await expect(page).toHaveTitle(`${home.heading} — ${TITLE_SUFFIX[home.lang]}`);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			`https://help.emeditor.com/${home.lang}/`,
		);
		await expect(page.locator('.body h1').first()).toHaveText(home.heading);
		await expect(page.locator('.sphinxsidebar')).toHaveCount(1);
		await expect(page.locator('#languageDropdown-title')).toHaveText(LANGUAGE_NAMES[home.lang]);
	});
}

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
		await expect(page).toHaveTitle(new RegExp(`— ${TITLE_SUFFIX[item.lang]}$`));
		await expect(page.locator('.body h1').first()).toBeVisible();
		await expect(page.locator('.sphinxsidebar')).toHaveCount(1);
	});
}
