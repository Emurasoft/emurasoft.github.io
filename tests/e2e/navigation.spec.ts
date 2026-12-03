import { expect, test } from './helpers';

test('the sidebar toggle hides and shows the sidebar', async ({ page }) => {
	await page.goto('/en/cmd/');
	const sidebar = page.locator('.sphinxsidebar');
	const visible = await sidebar.isVisible();
	await page.locator('#toggle_sidebar a').click();
	if (visible) {
		await expect(sidebar).toBeHidden();
	} else {
		await expect(sidebar).toBeVisible();
	}
	await page.locator('#toggle_sidebar a').click();
	if (visible) {
		await expect(sidebar).toBeVisible();
	} else {
		await expect(sidebar).toBeHidden();
	}
});

test('the page contents toggle hides and shows the panel', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const visible = await panel.isVisible();
	let control = page.locator('#show_right_sidebar a.toggle_right_sidebar');
	if (visible) {
		control = page.locator('#right_sidebar a.toggle_right_sidebar');
	}
	await control.click();
	if (visible) {
		await expect(panel).toBeHidden();
	} else {
		await expect(panel).toBeVisible();
	}
});

test('a macro page shows localized previous and next links', async ({ page }) => {
	await page.goto('/ja/macro/features/macro_ide');
	const links = page.locator('.nextprevious a');
	await expect(links).toHaveCount(2);
	await expect(links.nth(0)).toContainText('前のトピックへ:');
	await expect(links.nth(1)).toContainText('次のトピックへ:');
});

test('external links open in a new tab', async ({ page }) => {
	await page.goto('/en/about/thirdPartyLicenses');
	const link = page.locator('a[href^="https://"]').first();
	await expect(link).toHaveAttribute('target', '_blank');
});
