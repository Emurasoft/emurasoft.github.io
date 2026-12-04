import { expect, test } from '@playwright/test';

// The browser logs a console error for the 404 document itself, so this spec
// uses the plain test and checks the response and the page content only.
test('an unknown address returns the 404 page', async ({ page }) => {
	const response = await page.goto('/en/no-such-page');
	expect(response?.status()).toBe(404);
	await expect(page).toHaveTitle('404 page not found – EmEditor Help');
});
