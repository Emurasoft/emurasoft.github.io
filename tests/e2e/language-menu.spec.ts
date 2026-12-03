import { expect, test } from './helpers';

test('the menu links to the same page or the language home', async ({ page }) => {
	await page.goto('/en/about/thirdPartyLicenses');
	await expect(page.locator('#languageDropdown-ko')).toHaveAttribute('href', '/ko/');
	await expect(page.locator('#languageDropdown-en')).toHaveAttribute('href', '/en/about/thirdPartyLicenses');
	await page.locator('#languageDropdown-title').click();
	await expect(page.locator('#languageDropdown-title')).toHaveAttribute('aria-expanded', 'true');
	await expect(page.locator('#languageDropdown-menu')).toBeVisible();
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

test('hovering the trigger opens the menu and leaving closes it', async ({ page }, testInfo) => {
	test.skip(testInfo.project.use.hasTouch === true, 'touch devices do not hover');
	await page.goto('/en/');
	const trigger = page.locator('#languageDropdown-title');
	await trigger.hover();
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await expect(page.locator('#languageDropdown-menu')).toBeVisible();
	await page.mouse.move(0, 400);
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
});

test('the keyboard opens and closes the menu', async ({ page }) => {
	await page.goto('/en/');
	const trigger = page.locator('#languageDropdown-title');
	await trigger.focus();
	await page.keyboard.press('Enter');
	await expect(trigger).toHaveAttribute('aria-expanded', 'true');
	await expect(page.locator('#languageDropdown-menu')).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(trigger).toHaveAttribute('aria-expanded', 'false');
	await expect(page.locator('#languageDropdown-menu')).toBeHidden();
});
