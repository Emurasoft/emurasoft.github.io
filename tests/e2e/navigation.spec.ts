import { expect, test } from './helpers';

const MOBILE_VIEWPORT = { width: 412, height: 915 };
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };

test('the sidebar toggle hides and shows the sidebar', async ({ page }) => {
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');
	if (await sidebar.isVisible()) {
		await expect(showButton).toBeHidden();
		await page.locator('#toggle_sidebar').click();
	}
	await expect(sidebar).toBeHidden();
	await expect(showButton).toBeVisible();
	await showButton.click();
	await expect(sidebar).toBeVisible();
	await expect(showButton).toBeHidden();
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toBeHidden();
});

test('the sidebar starts closed on mobile and open on desktop', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await expect(sidebar).toBeHidden();
	await expect(showButton).toBeVisible();

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.reload();
	await expect(sidebar).toBeVisible();
	await expect(sidebar).toHaveCSS('position', 'fixed');
	await expect(sidebar).toHaveCSS('width', '240px');
	await expect(showButton).toBeHidden();

	// The desktop rail keeps the hide button at the right of the panel.
	const sidebarBox = await sidebar.boundingBox();
	const hideBox = await page.locator('#toggle_sidebar').boundingBox();
	if (sidebarBox === null || hideBox === null) {
		throw new Error('Expected the sidebar and hide button bounding boxes');
	}
	expect(hideBox.x).toBeGreaterThan(sidebarBox.x + sidebarBox.width / 2);
});

test('the sidebar opens above the content on mobile', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');
	const hideButton = page.locator('#toggle_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	const showBox = await showButton.boundingBox();
	if (showBox === null) {
		throw new Error('Expected the show button bounding box');
	}
	await showButton.click();

	await expect(sidebar).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(sidebar).toHaveCSS('position', 'static');
	await expect(sidebar).toHaveCSS('border-right-width', '0px');
	await expect(sidebar).toHaveCSS('border-bottom-width', '1px');
	await expect(sidebar).toHaveCSS('overflow-y', 'auto');

	const sidebarBox = await sidebar.boundingBox();
	const contentBox = await page.locator('.document').boundingBox();
	if (sidebarBox === null || contentBox === null) {
		throw new Error('Expected the sidebar and document bounding boxes');
	}
	const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
	expect(Math.abs(sidebarBox.width - viewportWidth)).toBeLessThanOrEqual(1);
	expect(sidebarBox.height).toBeLessThanOrEqual(MOBILE_VIEWPORT.height * 0.7 + 1);
	expect(sidebarBox.y + sidebarBox.height).toBeLessThanOrEqual(contentBox.y + 1);

	// The hamburger sits where the collapsed icon was, so it does not move.
	const hideBox = await hideButton.boundingBox();
	if (hideBox === null) {
		throw new Error('Expected the hide button bounding box');
	}
	expect(Math.abs(hideBox.x - showBox.x)).toBeLessThanOrEqual(1);
	expect(Math.abs(hideBox.y - showBox.y)).toBeLessThanOrEqual(1);
	expect(Math.abs(hideBox.width - showBox.width)).toBeLessThanOrEqual(1);
	expect(Math.abs(hideBox.height - showBox.height)).toBeLessThanOrEqual(1);

	// Nothing clips the button, so the icon's left edge is clickable.
	const iconLeftHit = await page.evaluate(() => {
		const button = document.getElementById('toggle_sidebar');
		if (button === null) {
			return false;
		}
		const icon = button.querySelector('svg');
		if (icon === null) {
			return false;
		}
		const box = icon.getBoundingClientRect();
		const hit = document.elementFromPoint(box.x + 1, box.y + box.height / 2);
		return hit !== null && button.contains(hit);
	});
	expect(iconLeftHit).toBe(true);
});

test('the mobile sidebar closes again', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await showButton.click();
	await expect(sidebar).toBeVisible();

	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toBeHidden();
	await expect(showButton).toBeVisible();
});

test('opening the mobile sidebar while scrolled down brings it into view', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
	await showButton.click();
	await expect(sidebar).toBeVisible();

	const sidebarBox = await sidebar.boundingBox();
	if (sidebarBox === null) {
		throw new Error('Expected the sidebar bounding box');
	}
	expect(sidebarBox.y).toBeGreaterThanOrEqual(0);
	expect(sidebarBox.y).toBeLessThan(MOBILE_VIEWPORT.height);
	await expect(showButton).toBeHidden();
});

test('resizing the window does not change the sidebar state', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await expect(sidebar).toBeHidden();

	// Closed on mobile stays closed when the window widens and narrows again.
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toBeHidden();
	await expect(showButton).toBeVisible();
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toBeHidden();

	// Opened on mobile stays open when widened to the fixed rail and narrowed again.
	await showButton.click();
	await expect(sidebar).toBeVisible();
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toBeVisible();
	await expect(sidebar).toHaveCSS('position', 'fixed');
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toBeVisible();
	await expect(sidebar).toHaveCSS('position', 'static');

	// Hidden on mobile stays hidden when widened.
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toBeHidden();
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toBeHidden();
	await expect(showButton).toBeVisible();

	// A desktop load opens it, and narrowing keeps it open.
	await page.reload();
	await expect(sidebar).toBeVisible();
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toBeVisible();
	await expect(sidebar).toHaveCSS('position', 'static');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toBeVisible();
	await expect(sidebar).toHaveCSS('position', 'fixed');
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
