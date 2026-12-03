import { THEME_STORAGE_KEY } from '../../src/lib/theme';
import { expect, test } from './helpers';

test('a dark system preference selects dark on a first visit', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/en/');
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	await expect(page.locator('#mode_toggle')).toHaveAccessibleName('Color mode: Dark. Switch to darkest.');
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
	const toggle = page.locator('#mode_toggle');
	await expect(html).toHaveAttribute('data-mode', 'light');
	await expect(toggle).toHaveRole('button');
	await expect(toggle).toHaveAccessibleName('Color mode: Light. Switch to dark.');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'dark');
	await expect(toggle).toHaveAccessibleName('Color mode: Dark. Switch to darkest.');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'darkest');
	await expect(toggle).toHaveAccessibleName('Color mode: Darkest. Switch to light.');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'light');
	await expect(toggle).toHaveAccessibleName('Color mode: Light. Switch to dark.');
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
