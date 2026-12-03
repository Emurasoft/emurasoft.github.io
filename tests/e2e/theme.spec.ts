import { THEME_STORAGE_KEY } from '../../src/lib/theme';
import { expect, test } from './helpers';

test('a dark system preference selects dark on a first visit', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/en/');
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	const stored = await page.evaluate((key) => localStorage.getItem(key), THEME_STORAGE_KEY);
	expect(stored).toBeNull();
});

test('an invalid saved mode falls back to the system preference', async ({ page }) => {
	await page.addInitScript((key) => {
		localStorage.setItem(key, 'sepia');
	}, THEME_STORAGE_KEY);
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

test('the palette follows the selected mode', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/');
	const body = page.locator('body');
	const nav = page.locator('#top_nav nav');
	const icons = page.locator('#mode_toggle img:visible');

	await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	await expect(body).toHaveCSS('color', 'rgb(37, 38, 48)');
	await expect(nav).toHaveCSS('background-color', 'rgb(248, 248, 248)');
	await expect(icons).toHaveCount(1);

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	await expect(body).toHaveCSS('background-color', 'rgb(36, 36, 41)');
	await expect(body).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(nav).toHaveCSS('background-color', 'rgb(248, 248, 248)');
	await expect(icons).toHaveCount(1);

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'darkest');
	await expect(body).toHaveCSS('background-color', 'rgb(0, 0, 0)');
	await expect(body).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(nav).toHaveCSS('background-color', 'rgb(248, 248, 248)');
	await expect(icons).toHaveCount(1);
});

test('the chosen mode survives a reload', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/');
	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	expect(await page.evaluate((key) => localStorage.getItem(key), THEME_STORAGE_KEY)).toBe('dark');
	await page.reload();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
});
