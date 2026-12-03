import { expect, test } from './helpers';

test('the menu links to the same page or the language home', async ({ page }) => {
	await page.goto('/en/about/thirdPartyLicenses');
	await expect(page.locator('#languageDropdown-ko')).toHaveAttribute('href', '/ko/');
	await expect(page.locator('#languageDropdown-en')).toHaveAttribute('href', '/en/about/thirdPartyLicenses');
	await page.locator('#languageDropdown-title').click();
	await expect(page.locator('#languageDropdown')).toHaveClass(/active/);
	await page.locator('#languageDropdown-ko').click();
	await page.waitForURL('/ko/');
	await expect(page.locator('html')).toHaveAttribute('lang', 'ko');
});

test('the menu keeps the current page for a language that has it', async ({ page }) => {
	await page.goto('/ja/about/thirdPartyLicenses');
	await expect(page.locator('#languageDropdown-en')).toHaveAttribute('href', '/en/about/thirdPartyLicenses');
	await page.locator('#languageDropdown-title').click();
	await page.locator('#languageDropdown-en').click();
	await page.waitForURL('/en/about/thirdPartyLicenses');
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});
