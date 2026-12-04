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

test('the navigation hide button stays put while the list scrolls', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const hideButton = page.locator('#toggle_sidebar');
	const wrapper = page.locator('.sphinxsidebarwrapper');

	const before = await hideButton.boundingBox();
	if (before === null) {
		throw new Error('Expected the sidebar hide button bounding box');
	}
	await wrapper.evaluate((element) => {
		element.scrollTop = 120;
	});
	expect(await wrapper.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

	const after = await hideButton.boundingBox();
	if (after === null) {
		throw new Error('Expected the sidebar hide button bounding box');
	}
	expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
	expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
});

test('the mobile navigation hide button stays put while the list scrolls', async ({ page }) => {
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const hideButton = page.locator('#toggle_sidebar');
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toBeVisible();
	// Wait for the in-flow height animation to clear its inline height, so the
	// panel's scroll range is final before it is measured.
	await expect.poll(() => sidebar.evaluate((element) => element.style.height)).toBe('');

	const before = await hideButton.boundingBox();
	if (before === null) {
		throw new Error('Expected the sidebar hide button bounding box');
	}
	await sidebar.evaluate((element) => {
		element.scrollTop = 120;
	});
	expect(await sidebar.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

	const after = await hideButton.boundingBox();
	if (after === null) {
		throw new Error('Expected the sidebar hide button bounding box');
	}
	expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
	expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
});

test('the navigation sidebar has no right padding', async ({ page }) => {
	await page.goto('/en/cmd/');
	await expect(page.locator('#sidebar')).toHaveCSS('padding-right', '0px');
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

test('widening after opening on mobile keeps the desktop content clear of the sidebar', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const content = page.locator('.document');

	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toBeHidden();

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toBeVisible();

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveCSS('position', 'fixed');
	await expect(content).toHaveCSS('margin-left', '240px');
});

test('the page contents toggle hides and shows the panel', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();

	await page.locator('#toggle_right_sidebar').click();
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();

	await showButton.click();
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
});

test('the page contents panel starts closed on mobile and open on desktop', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();
	await expect(panel).toHaveCSS('position', 'fixed');

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.reload();
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(panel).toHaveCSS('position', 'fixed');
	await expect(panel).toHaveCSS('width', '240px');
});

test('the page contents hide button sits at the panel left edge', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');

	for (const viewport of [MOBILE_VIEWPORT, DESKTOP_VIEWPORT]) {
		await page.setViewportSize(viewport);
		await page.goto('/en/cmd/csv/align_center');
		if (!(await panel.isVisible())) {
			await showButton.click();
		}
		// Let the slide settle before measuring; the two boxes below are read
		// at different moments, and a moving panel would skew their relation.
		await expect(panel).toHaveCSS('transform', 'none');

		const panelBox = await panel.boundingBox();
		const hideBox = await hideButton.boundingBox();
		if (panelBox === null || hideBox === null) {
			throw new Error('Expected the page contents panel and hide button bounding boxes');
		}
		// The hide button hugs the panel's left edge, inside its own padding.
		expect(hideBox.x).toBeGreaterThanOrEqual(panelBox.x);
		expect(hideBox.x - panelBox.x).toBeLessThanOrEqual(24);

		await hideButton.click();
		const showBox = await showButton.boundingBox();
		if (showBox === null) {
			throw new Error('Expected the page contents show button bounding box');
		}
		// Hiding does not move the icon vertically, and the show button waits
		// at the opposite edge, where the panel used to be.
		expect(Math.abs(hideBox.y - showBox.y)).toBeLessThanOrEqual(1);
		expect(showBox.x).toBeGreaterThan(panelBox.x + panelBox.width / 2);
	}
});

test('the page contents hide button stays put while the list scrolls', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/dlg/replace_in_files/');
	const panel = page.locator('#right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');
	await expect(panel).toBeVisible();
	await expect(panel).toHaveCSS('transform', 'none');

	const before = await hideButton.boundingBox();
	if (before === null) {
		throw new Error('Expected the page contents hide button bounding box');
	}
	await panel.evaluate((element) => {
		element.scrollTop = 120;
	});
	expect(await panel.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

	const after = await hideButton.boundingBox();
	if (after === null) {
		throw new Error('Expected the page contents hide button bounding box');
	}
	expect(Math.abs(after.x - before.x)).toBeLessThanOrEqual(1);
	expect(Math.abs(after.y - before.y)).toBeLessThanOrEqual(1);
});

test('the page contents sidebar has no right padding', async ({ page }) => {
	await page.goto('/en/dlg/replace_in_files/');
	await expect(page.locator('#right_sidebar')).toHaveCSS('padding-right', '0px');
});

test('resizing the window does not change the page contents state', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await expect(panel).toBeHidden();

	// Closed on mobile stays closed when widened.
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();

	// Opened stays open across the breakpoint.
	await showButton.click();
	await expect(panel).toBeVisible();
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeVisible();
});

test('the navigation and page contents panels can both be open', async ({ page }) => {
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');

	await page.locator('#show_sidebar').click();
	await page.locator('#show_right_sidebar').click();

	await expect(page.locator('#sidebar')).toBeVisible();
	await expect(page.locator('#right_sidebar')).toBeVisible();
});

test('the page contents controls are labeled buttons', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	const showButton = page.locator('#show_right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');

	await expect(showButton).toHaveRole('button');
	await expect(showButton).toHaveAttribute('aria-controls', 'right_sidebar');
	await expect(showButton).toHaveAttribute('aria-label', 'Show page contents');
	await expect(hideButton).toHaveRole('button');
	await expect(hideButton).toHaveAttribute('aria-controls', 'right_sidebar');
	await expect(hideButton).toHaveAttribute('aria-label', 'Hide page contents');
});

test('the sidebar controls announce whether the panel is open', async ({ page }) => {
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');
	const hideButton = page.locator('#toggle_sidebar');

	await expect(sidebar).toBeHidden();
	await expect(showButton).toHaveAttribute('aria-expanded', 'false');

	await showButton.click();
	await expect(sidebar).toBeVisible();
	await expect(hideButton).toHaveAttribute('aria-expanded', 'true');

	await hideButton.click();
	await expect(sidebar).toBeHidden();
	await expect(showButton).toHaveAttribute('aria-expanded', 'false');
});

test('the page contents controls announce whether the panel is open', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');

	await expect(panel).toBeVisible();
	await expect(hideButton).toHaveAttribute('aria-expanded', 'true');

	await hideButton.click();
	await expect(panel).toBeHidden();
	await expect(showButton).toHaveAttribute('aria-expanded', 'false');

	await showButton.click();
	await expect(panel).toBeVisible();
	await expect(hideButton).toHaveAttribute('aria-expanded', 'true');
});

test('closing the desktop sidebar lets the content fill the space', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const content = page.locator('.document');

	await expect(content).toHaveCSS('margin-left', '240px');
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toBeHidden();
	await expect(content).toHaveCSS('margin-left', '0px');

	await page.locator('#show_sidebar').click();
	await expect(sidebar).toBeVisible();
	await expect(content).toHaveCSS('margin-left', '240px');
});

test('closing the page contents panel lets the content fill the space', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const content = page.locator('.document');

	await expect(content).toHaveCSS('margin-right', '240px');
	await page.locator('#toggle_right_sidebar').click();
	await expect(panel).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '0px');

	await page.locator('#show_right_sidebar').click();
	await expect(panel).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '240px');
});

test('reduced motion toggles the sidebar instantly', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const content = page.locator('.document');

	await page.locator('#toggle_sidebar').click();
	expect(await sidebar.isHidden()).toBe(true);
	expect(await content.evaluate((element) => window.getComputedStyle(element).marginLeft)).toBe('0px');

	await page.locator('#show_sidebar').click();
	expect(await sidebar.isVisible()).toBe(true);
	expect(await content.evaluate((element) => window.getComputedStyle(element).marginLeft)).toBe('240px');
});

test('the sidebar marks the current page', async ({ page }) => {
	await page.goto('/en/cmd/');
	const sectionCurrent = page.locator('#sidebar a[aria-current="page"]');
	await expect(sectionCurrent).toHaveCount(1);
	await expect(sectionCurrent).toHaveAttribute('href', '/en/cmd/');

	await page.goto('/en/cmd/csv/');
	const childCurrent = page.locator('#sidebar a[aria-current="page"]');
	await expect(childCurrent).toHaveCount(1);
	await expect(childCurrent).toHaveAttribute('href', '/en/cmd/csv/');
});

test('the breadcrumb trail is a labeled navigation region', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	const breadcrumb = page.getByRole('navigation', { name: 'Breadcrumb' });
	await expect(breadcrumb).toBeVisible();
	await expect(breadcrumb.locator('ol')).toBeVisible();
	await expect(breadcrumb.locator('a')).toHaveCount(2);
	await expect(breadcrumb.locator('[aria-current="page"]')).toHaveText('Align Center command');

	await page.goto('/ja/cmd/csv/align_center');
	await expect(page.getByRole('navigation', { name: 'パンくずリスト' })).toBeVisible();
});

test('the breadcrumb and topic navigation use the top bar margins', async ({ page }) => {
	for (const viewport of [
		{ width: 1920, height: 1080 },
		{ width: 412, height: 915 },
	]) {
		await page.setViewportSize(viewport);
		await page.goto('/en/macro/features/macro_ide');
		const logoBox = await page.locator('#top_nav h1 a').boundingBox();
		const breadcrumbBox = await page.getByRole('navigation', { name: 'Breadcrumb' }).boundingBox();
		const prevBox = await page.locator('.nextprevious a').first().boundingBox();
		const nextBox = await page.locator('.nextprevious a').last().boundingBox();
		const themeBox = await page.locator('#mode_toggle').boundingBox();
		if (logoBox === null || breadcrumbBox === null || prevBox === null || nextBox === null || themeBox === null) {
			throw new Error('Expected the top bar, breadcrumb, and topic link boxes');
		}
		expect(Math.abs(breadcrumbBox.x - logoBox.x)).toBeLessThanOrEqual(1);
		expect(Math.abs(prevBox.x - logoBox.x)).toBeLessThanOrEqual(1);
		expect(Math.abs(nextBox.x + nextBox.width - themeBox.x - themeBox.width)).toBeLessThanOrEqual(1);
	}
});

test('the search field has an accessible label', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search box is hidden below the site breakpoint');
	await page.goto('/en/');
	await expect(page.getByLabel('Quick search')).toBeVisible();
	await expect(page.locator('#searchbox button')).toHaveText('Search');
});

test('a macro page shows localized previous and next links', async ({ page }) => {
	await page.goto('/ja/macro/features/macro_ide');
	const links = page.locator('.nextprevious a');
	await expect(links).toHaveCount(2);
	await expect(links.nth(0)).toContainText('前のトピックへ:');
	await expect(links.nth(1)).toContainText('次のトピックへ:');
	await expect(links.nth(0)).toHaveAttribute('rel', 'prev');
	await expect(links.nth(1)).toHaveAttribute('rel', 'next');
	await expect(page.getByRole('navigation', { name: 'トピックナビゲーション' })).toBeVisible();
});

test('external links open in a new tab', async ({ page }) => {
	await page.goto('/en/about/thirdPartyLicenses');
	const link = page.locator('a[href^="https://"]').first();
	await expect(link).toHaveAttribute('target', '_blank');
});
