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
