import { expect, test } from '@playwright/test';

// The browser logs a console error for the 404 document itself, so this spec
// uses the plain test and checks the response and the page content only.
test('an unknown address returns the 404 page', async ({ page }) => {
	const response = await page.goto('/en/no-such-page');
	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle('404 page not found – EmEditor Help');

	const main = page.locator('#main-content');
	const search = main.locator('form#not-found-search');
	await expect(search).toHaveAttribute('action', '/en/search');
	await expect(search.locator('input[name="q"]')).toHaveAttribute('placeholder', 'Search the Help');
	await expect(search.getByRole('button', { name: 'Search' })).toBeVisible();
	await expect(main.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/en/');
	await expect(page.locator('#searchbox form')).toHaveAttribute('action', '/en/search');
});

test.describe('an unknown address without a language prefix follows the browser language', () => {
	test.use({ locale: 'ja-JP' });

	test('localizes the recovery controls', async ({ page }) => {
		const response = await page.goto('/no-such-page');
		expect(response?.status()).toBe(404);
		await expect(page.locator('#not-found-title')).toHaveText('404 ページが見つかりません');

		const main = page.locator('#main-content');
		await expect(main.locator('form#not-found-search')).toHaveAttribute('action', '/ja/search');
		await expect(main.getByRole('link', { name: 'ホームに戻る' })).toHaveAttribute('href', '/ja/');
	});
});
