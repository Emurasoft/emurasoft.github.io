import { expect, test } from './helpers';

test('a dark system preference selects dark on a first visit', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/en/');
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
});

test('the toggle cycles light, dark, and darkest', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/');
	const html = page.locator('html');
	await expect(html).toHaveAttribute('data-mode', 'light');
	await page.locator('#mode_toggle').click();
	await expect(html).toHaveAttribute('data-mode', 'dark');
	await page.locator('#mode_toggle').click();
	await expect(html).toHaveAttribute('data-mode', 'darkest');
	await page.locator('#mode_toggle').click();
	await expect(html).toHaveAttribute('data-mode', 'light');
});

test('the chosen mode survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/');
	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	expect(await page.evaluate(() => localStorage.getItem('piccoloThemeMode'))).toBe('dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
});
