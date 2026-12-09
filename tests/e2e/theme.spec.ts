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
	const icon = page.locator('#mode_toggle .theme-icon');
	const iconFile = (): Promise<string> => icon.evaluate((element) => getComputedStyle(element).maskImage);
	await expect(html).toHaveAttribute('data-mode', 'light');
	await expect(toggle).toHaveRole('button');
	await expect(toggle).toHaveAccessibleName('Color mode: Light. Switch to dark.');
	expect(await iconFile()).toContain('mode_toggle_dark.svg');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'dark');
	await expect(toggle).toHaveAccessibleName('Color mode: Dark. Switch to darkest.');
	expect(await iconFile()).toContain('mode_toggle_darkest.svg');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'darkest');
	await expect(toggle).toHaveAccessibleName('Color mode: Darkest. Switch to light.');
	expect(await iconFile()).toContain('mode_toggle_light.svg');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'light');
	await expect(toggle).toHaveAccessibleName('Color mode: Light. Switch to dark.');
	expect(await iconFile()).toContain('mode_toggle_dark.svg');
});

test('the palette follows the selected mode', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/');
	const body = page.locator('body');
	const nav = page.locator('#top_nav nav');
	const searchGroup = page.locator('.nav-search-group');
	const searchInput = page.locator('#search-input');
	const link = page.locator('.body a').first();

	await expect(body).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	await expect(body).toHaveCSS('color', 'rgb(34, 34, 34)');
	await expect(nav).toHaveCSS('background-color', 'rgb(250, 250, 250)');
	await expect(nav).toHaveCSS('border-bottom-width', '1px');
	await expect(nav).toHaveCSS('border-bottom-color', 'rgb(225, 225, 225)');
	await expect(searchGroup).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	await expect(searchInput).toHaveCSS('color', 'rgb(51, 51, 51)');
	await expect(link).toHaveCSS('color', 'rgb(220, 42, 0)');

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	await expect(body).toHaveCSS('background-color', 'rgb(36, 36, 41)');
	await expect(body).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(nav).toHaveCSS('background-color', 'rgb(36, 36, 41)');
	await expect(nav).toHaveCSS('border-bottom-color', 'rgba(255, 255, 255, 0.1)');
	await expect(searchGroup).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.06)');
	await expect(searchInput).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(link).toHaveCSS('color', 'rgb(49, 155, 224)');

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'darkest');
	await expect(body).toHaveCSS('background-color', 'rgb(0, 0, 0)');
	await expect(body).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(nav).toHaveCSS('background-color', 'rgb(36, 36, 41)');
	await expect(nav).toHaveCSS('border-bottom-color', 'rgb(36, 36, 41)');
	await expect(searchGroup).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.06)');
	await expect(searchInput).toHaveCSS('color', 'rgb(255, 255, 255)');
});

test('the Search page form stays readable in every mode', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/en/search');
	const input = page.locator('#search-page-input');
	const group = page.locator('.page-search-group');
	const button = page.locator('#search-form button');

	await expect(input).toHaveCSS('color', 'rgb(34, 34, 34)');
	await expect(group).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	await expect(button).toHaveCSS('color', 'rgb(51, 51, 51)');

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	await expect(input).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(group).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.06)');
	await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');

	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'darkest');
	await expect(input).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(group).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.1)');
	await expect(button).toHaveCSS('color', 'rgb(255, 255, 255)');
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
