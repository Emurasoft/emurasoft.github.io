import { SKIP_TO_CONTENT_LABEL } from '../../src/i18n/ui';
import { LANGS } from '../../src/lib/langs';
import { expect, test } from './helpers';

const SKIP_LINK = 'a[href="#main-content"]';

test('the skip link is hidden until it receives focus', async ({ page }) => {
	await page.goto('/en/');
	const link = page.locator(SKIP_LINK);
	await expect(link).toHaveCSS('position', 'absolute');
	const box = await link.boundingBox();
	expect(box?.width ?? 0).toBeLessThanOrEqual(1);
});

test('the first Tab reveals the skip link and Enter focuses the main content', async ({ page }) => {
	await page.goto('/en/');
	await page.keyboard.press('Tab');

	const link = page.locator(SKIP_LINK);
	await expect(link).toBeFocused();
	await expect(link).toHaveText(SKIP_TO_CONTENT_LABEL.en);
	await expect(link).toHaveCSS('position', 'fixed');
	await expect(link).toHaveCSS('outline-style', 'solid');
	await expect(link).toHaveCSS('outline-width', '2px');

	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/#main-content$/);
	const main = page.locator('#main-content');
	await expect(main).toBeFocused();
	await expect(main).toHaveRole('main');
});

for (const lang of LANGS) {
	test(`the ${lang} skip link is localized`, async ({ page }) => {
		await page.goto(`/${lang}/`);
		await page.keyboard.press('Tab');
		await expect(page.locator(SKIP_LINK)).toHaveText(SKIP_TO_CONTENT_LABEL[lang]);
	});
}
