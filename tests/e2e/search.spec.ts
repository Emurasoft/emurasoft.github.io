import { SEARCH_PAGE_TITLE, SEARCH_UNAVAILABLE, TITLE_SUFFIX } from '../../src/i18n/ui';
import { LANGS } from '../../src/lib/langs';
import { expect, test } from './helpers';

for (const lang of LANGS) {
	test(`the ${lang} search page shows its unavailable message`, async ({ page }) => {
		const response = await page.goto(`/${lang}/search?q=test`);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(`${SEARCH_PAGE_TITLE[lang]} — ${TITLE_SUFFIX[lang]}`);
		await expect(page.locator('#search-documentation')).toHaveText(SEARCH_PAGE_TITLE[lang]);
		await expect(page.locator('.body')).toContainText(SEARCH_UNAVAILABLE[lang]);
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
		await expect(page.locator('.searchbox_wrapper')).toHaveCount(0);
	});
}

test('the search box sits left of the language picker in a centered bar', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search box is hidden below the site breakpoint');
	await page.goto('/en/');
	await expect(page.locator('#top_nav nav > div')).toHaveCSS('max-width', '1310px');
	const search = page.locator('#searchbox');
	const language = page.locator('#languageDropdown-title');
	await expect(search).toBeVisible();
	const searchBox = await search.boundingBox();
	const languageBox = await language.boundingBox();
	expect(searchBox).not.toBeNull();
	expect(languageBox).not.toBeNull();
	if (searchBox && languageBox) {
		expect(searchBox.x).toBeLessThan(languageBox.x);
	}
});
