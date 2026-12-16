import { expect, test } from './helpers';
import type { Locator } from '@playwright/test';

const MOBILE_VIEWPORT = { width: 412, height: 915 };
const DESKTOP_VIEWPORT = { width: 1280, height: 800 };
const SIDEBAR_WIDTH = 256;
const SIDEBAR_MOBILE_WIDTH = 288;
const SIDEBAR_BREAKPOINT = 768;

/**
 * The visible rail's left edge. A missing box reports NaN so a poll keeps
 * waiting instead of comparing against a made-up number.
 */
const navigationX = async (nav: Locator): Promise<number> => {
	const box = await nav.boundingBox();
	return box === null ? Number.NaN : box.x;
};

test('the sidebar toggle hides and shows the sidebar', async ({ page }) => {
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const nav = page.locator('#sidebar > nav');
	const showButton = page.locator('#show_sidebar');
	if ((await sidebar.getAttribute('aria-hidden')) === 'false') {
		await expect(showButton).toBeHidden();
		await page.locator('#toggle_sidebar').click();
	}
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(sidebar).toHaveAttribute('inert', '');
	await expect(showButton).toBeVisible();
	await expect.poll(() => navigationX(nav)).toBeLessThan(0);
	await showButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(sidebar).not.toHaveAttribute('inert');
	await expect(showButton).toBeHidden();
	await expect.poll(async () => Math.abs(await navigationX(nav))).toBeLessThanOrEqual(1);
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
});

test('the sidebar starts closed on mobile and open on desktop', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const nav = page.locator('#sidebar > nav');
	const showButton = page.locator('#show_sidebar');
	const hideButton = page.locator('#toggle_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(sidebar).toHaveAttribute('inert', '');
	await expect(showButton).toBeVisible();

	// The opened mobile panel is a fixed sheet, not an in-flow panel.
	await showButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');
	await expect(nav).toHaveCSS('width', `${SIDEBAR_MOBILE_WIDTH}px`);
	await expect.poll(async () => Math.abs(await navigationX(nav))).toBeLessThanOrEqual(1);
	await hideButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.reload();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');
	await expect(nav).toHaveCSS('width', `${SIDEBAR_WIDTH}px`);
	await expect(showButton).toBeHidden();

	// The desktop rail keeps the hide button at the right of the panel.
	const sidebarBox = await nav.boundingBox();
	const hideBox = await hideButton.boundingBox();
	if (sidebarBox === null || hideBox === null) {
		throw new Error('Expected the sidebar and hide button bounding boxes');
	}
	expect(hideBox.x).toBeGreaterThan(sidebarBox.x + sidebarBox.width / 2);
});

test('the navigation opens over the content on mobile', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const nav = page.locator('#sidebar > nav');
	const showButton = page.locator('#show_sidebar');
	const hideButton = page.locator('#toggle_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	const contentBefore = await page.locator('.document').boundingBox();
	if (contentBefore === null) {
		throw new Error('Expected the document bounding box');
	}
	await showButton.click();

	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(showButton).toBeHidden();
	await expect(nav).toHaveCSS('position', 'fixed');
	await expect(nav).toHaveCSS('width', `${SIDEBAR_MOBILE_WIDTH}px`);
	await expect(nav).toHaveCSS('border-right-width', '1px');
	await expect(nav).toHaveCSS('border-bottom-width', '0px');
	// Let the slide settle before measuring, so the box is at its open position.
	await expect.poll(async () => Math.abs(await navigationX(nav))).toBeLessThanOrEqual(1);

	const sidebarBox = await nav.boundingBox();
	const contentAfter = await page.locator('.document').boundingBox();
	if (sidebarBox === null || contentAfter === null) {
		throw new Error('Expected the sidebar and document bounding boxes');
	}
	expect(Math.abs(sidebarBox.x)).toBeLessThanOrEqual(1);
	const navbarHeight = await page.locator('#top_nav').evaluate((element) => {
		return element.getBoundingClientRect().height;
	});
	expect(sidebarBox.height).toBeGreaterThanOrEqual(MOBILE_VIEWPORT.height - navbarHeight - 1);
	// The sheet covers the page instead of pushing the article down.
	expect(Math.abs(contentAfter.y - contentBefore.y)).toBeLessThanOrEqual(1);

	// The hide button sits at the sheet's inner edge, on its right half.
	const hideBox = await hideButton.boundingBox();
	if (hideBox === null) {
		throw new Error('Expected the hide button bounding box');
	}
	expect(hideBox.x).toBeGreaterThan(sidebarBox.x + sidebarBox.width / 2);
});

test('tapping the mobile backdrop closes the navigation', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await showButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');

	// The sheet is narrower than the viewport, so this lands on its backdrop.
	await page.mouse.click(SIDEBAR_MOBILE_WIDTH + 60, 500);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(showButton).toBeVisible();
});

test('the sidebar switches at the basecoat breakpoint', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const nav = page.locator('#sidebar > nav');
	const content = page.locator('.content');
	const document = page.locator('.document');

	await page.setViewportSize({ width: SIDEBAR_BREAKPOINT - 1, height: 900 });
	await page.goto('/en/cmd/');
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(nav).toHaveCSS('width', `${SIDEBAR_MOBILE_WIDTH}px`);

	await page.setViewportSize({ width: SIDEBAR_BREAKPOINT, height: 900 });
	await page.reload();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('width', `${SIDEBAR_WIDTH}px`);
	await expect(content).toHaveCSS('margin-left', `${SIDEBAR_WIDTH}px`);
	// The page contents panel still uses the site breakpoint, so its gutter is
	// already gone at this width.
	await expect(document).toHaveCSS('margin-right', '0px');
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
	const wrapper = page.locator('.sphinxsidebarwrapper');
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	// The rail is fixed, so only its wrapper scrolls.
	await expect.poll(async () => Math.abs(await navigationX(page.locator('#sidebar > nav')))).toBeLessThanOrEqual(1);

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

test('the navigation sidebar has no right padding', async ({ page }) => {
	await page.goto('/en/cmd/');
	await expect(page.locator('#sidebar > nav')).toHaveCSS('padding-right', '0px');
});

test('opening the mobile page contents while scrolled down brings it into view', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
	await showButton.click();
	await expect(panel).toBeVisible();

	const panelBox = await panel.boundingBox();
	if (panelBox === null) {
		throw new Error('Expected the page contents panel bounding box');
	}
	expect(panelBox.y).toBeGreaterThanOrEqual(0);
	expect(panelBox.y).toBeLessThan(MOBILE_VIEWPORT.height);
	await expect(showButton).toBeHidden();
});

test('resizing the window keeps separate desktop and mobile sidebar states', async ({ page }) => {
	const sidebar = page.locator('#sidebar');
	const nav = page.locator('#sidebar > nav');
	const showButton = page.locator('#show_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/');
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');

	// Widening shows the desktop rail, which opens by default.
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');
	// Narrowing returns to the untouched mobile state: still closed.
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(showButton).toBeVisible();

	// Opening the mobile sheet does not close the desktop rail.
	await showButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');

	// Hiding the desktop rail does not close the mobile sheet.
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');

	// Closing the mobile sheet leaves the desktop rail closed.
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(showButton).toBeVisible();

	// A desktop load opens the rail, and narrowing keeps the fresh mobile state closed.
	await page.reload();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(nav).toHaveCSS('position', 'fixed');
});

test('the desktop gutter follows the desktop sidebar state after mobile use', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const content = page.locator('.content');

	// Closing the rail on desktop hands its width back to the content.
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(content).toHaveCSS('margin-left', '0px');

	// Opening the mobile sheet leaves the desktop rail closed, so no gutter.
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(content).toHaveCSS('margin-left', '0px');

	// Opening the desktop rail restores the gutter.
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(content).toHaveCSS('margin-left', `${SIDEBAR_WIDTH}px`);
});

test('a page without page contents keeps the gutter balancing the left rail', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');

	await expect(page.locator('#right_sidebar')).toHaveCount(0);
	await expect(page.locator('.document')).toHaveCSS('margin-right', '240px');
});

test('the page contents toggle hides and shows the panel', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const content = page.locator('.document');

	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '240px');

	await page.locator('#toggle_right_sidebar').click();
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '0px');

	await showButton.click();
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '240px');
});

test('a reversed page contents toggle leaves one panel and one margin animation', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const content = page.locator('.document');
	await expect(panel).toBeVisible();

	// Run both clicks in one task so the second toggle interrupts the first
	// animation before it can finish.
	const running = await page.evaluate(() => {
		document.getElementById('toggle_right_sidebar')?.click();
		document.getElementById('show_right_sidebar')?.click();
		return {
			panel: document.getElementById('right_sidebar')?.getAnimations().length ?? -1,
			content: document.querySelector('.document')?.getAnimations().length ?? -1,
		};
	});
	expect(running).toEqual({ panel: 1, content: 1 });

	await expect(panel).toBeVisible();
	await expect(panel).toHaveCSS('transform', 'none');
	await expect(content).toHaveCSS('margin-right', '240px');
	await expect.poll(() => panel.evaluate((element) => element.getAnimations().length)).toBe(0);
	await expect.poll(() => content.evaluate((element) => element.getAnimations().length)).toBe(0);
});

test('reduced motion toggles the page contents without animations', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const content = page.locator('.document');
	await expect(panel).toBeVisible();

	const hidden = await page.evaluate(() => {
		document.getElementById('toggle_right_sidebar')?.click();
		return {
			panel: document.getElementById('right_sidebar')?.getAnimations().length ?? -1,
			content: document.querySelector('.document')?.getAnimations().length ?? -1,
		};
	});
	expect(hidden).toEqual({ panel: 0, content: 0 });
	await expect(panel).toBeHidden();
	await expect(panel).toHaveCSS('transform', 'none');
	await expect(content).toHaveCSS('margin-right', '0px');

	const shown = await page.evaluate(() => {
		document.getElementById('show_right_sidebar')?.click();
		return {
			panel: document.getElementById('right_sidebar')?.getAnimations().length ?? -1,
			content: document.querySelector('.document')?.getAnimations().length ?? -1,
		};
	});
	expect(shown).toEqual({ panel: 0, content: 0 });
	await expect(panel).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '240px');
});

test('the mobile page contents animates a measured height and clears it', async ({ page }) => {
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	await expect(panel).toBeHidden();

	const running = await page.evaluate(() => {
		document.getElementById('show_right_sidebar')?.click();
		return document.getElementById('right_sidebar')?.getAnimations().length ?? -1;
	});
	expect(running).toBe(1);

	await expect(panel).toBeVisible();
	await expect.poll(() => panel.evaluate((element) => element.style.height)).toBe('');
	const height = await panel.evaluate((element) => element.getBoundingClientRect().height);
	expect(height).toBeLessThanOrEqual(MOBILE_VIEWPORT.height * 0.7 + 1);
	await expect.poll(() => panel.evaluate((element) => element.getAnimations().length)).toBe(0);
});

test('the page contents panel lists the page headings', async ({ page }) => {
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const toc = page.locator('#right_sidebar .page_toc');

	await expect(toc.locator('a[href="#"]')).toHaveText('Align Center command');
	await expect(toc.locator('a[href="#summary"]')).toHaveText('Summary');
	await expect(toc.locator('a[href="#macros"]')).toHaveText('Macros');
	await expect(toc.locator('a[href="#javascript"]')).toHaveText('[JavaScript]');
});

test('the page contents panel starts closed on mobile and open on desktop', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();
	await expect(panel).toHaveCSS('position', 'static');

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.reload();
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(panel).toHaveCSS('position', 'fixed');
	await expect(panel).toHaveCSS('width', '240px');
});

test('the page contents hide button sits at the panel right edge on mobile and left edge on desktop', async ({
	page,
}) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');

	const placements = [
		{ viewport: MOBILE_VIEWPORT, edge: 'right' },
		{ viewport: DESKTOP_VIEWPORT, edge: 'left' },
	] as const;

	for (const { viewport, edge } of placements) {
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
		// The full-width mobile panel keeps the icon at its right edge, under the
		// show button; the desktop rail hugs its left edge instead.
		if (edge === 'right') {
			const rightGap = panelBox.x + panelBox.width - (hideBox.x + hideBox.width);
			expect(rightGap).toBeGreaterThanOrEqual(0);
			expect(rightGap).toBeLessThanOrEqual(24);
		} else {
			expect(hideBox.x).toBeGreaterThanOrEqual(panelBox.x);
			expect(hideBox.x - panelBox.x).toBeLessThanOrEqual(24);
		}

		await hideButton.click();
		const showBox = await showButton.boundingBox();
		if (showBox === null) {
			throw new Error('Expected the page contents show button bounding box');
		}
		// Hiding does not move the icon vertically, and the show button waits
		// at the right edge, where the fixed icon lives on mobile.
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

test('the page contents opens above the content on mobile', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await showButton.click();

	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(panel).toHaveCSS('position', 'static');
	await expect(panel).toHaveCSS('border-left-width', '0px');
	await expect(panel).toHaveCSS('border-bottom-width', '1px');
	await expect(panel).toHaveCSS('overflow-y', 'auto');
	// Wait for the opening height animation to clear its inline height, so the
	// panel is measured at its final size.
	await expect.poll(() => panel.evaluate((element) => element.style.height)).toBe('');

	const panelBox = await panel.boundingBox();
	const contentBox = await page.locator('.document').boundingBox();
	if (panelBox === null || contentBox === null) {
		throw new Error('Expected the page contents and document bounding boxes');
	}
	const viewportWidth = await page.evaluate(() => document.documentElement.clientWidth);
	expect(Math.abs(panelBox.width - viewportWidth)).toBeLessThanOrEqual(1);
	expect(panelBox.height).toBeLessThanOrEqual(MOBILE_VIEWPORT.height * 0.7 + 1);
	expect(panelBox.y + panelBox.height).toBeLessThanOrEqual(contentBox.y + 1);
	expect(panelBox.y).toBeGreaterThanOrEqual(0);
});

test('the mobile page contents hide button stays put while the panel scrolls', async ({ page }) => {
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/dlg/replace_in_files/');
	const panel = page.locator('#right_sidebar');
	const hideButton = page.locator('#toggle_right_sidebar');
	await page.locator('#show_right_sidebar').click();
	await expect(panel).toBeVisible();
	await expect.poll(() => panel.evaluate((element) => element.style.height)).toBe('');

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

test('the open navigation drawer covers the page contents panel', async ({ page }) => {
	const sidebar = page.locator('#sidebar');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	// Open the page contents first: the navigation backdrop covers the page,
	// so its show button could not be tapped afterward.
	await page.locator('#show_right_sidebar').click();
	await page.locator('#show_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(page.locator('#right_sidebar')).toBeVisible();
	await expect.poll(async () => (await page.locator('#sidebar > nav').boundingBox())?.x ?? -1).toBeLessThanOrEqual(1);

	const drawerHit = await page.evaluate(() => {
		const panel = document.getElementById('sidebar');
		if (panel === null) {
			return false;
		}
		const hit = document.elementFromPoint(100, 300);
		return hit !== null && panel.contains(hit);
	});
	expect(drawerHit).toBe(true);
});

test('the page contents sidebar has no right padding', async ({ page }) => {
	await page.goto('/en/dlg/replace_in_files/');
	await expect(page.locator('#right_sidebar')).toHaveCSS('padding-right', '0px');
});

test('resizing the window does not change the page contents state', async ({ page }) => {
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const content = page.locator('.document');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	await expect(panel).toBeHidden();

	// Closed on mobile stays closed and gutter-free when widened.
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeHidden();
	await expect(showButton).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '0px');

	// Opened stays open across the breakpoint and follows the stylesheet gutter.
	await showButton.click();
	await expect(panel).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '240px');
	await page.setViewportSize(MOBILE_VIEWPORT);
	await expect(panel).toBeVisible();
	await expect(showButton).toBeHidden();
	await expect(panel).toHaveCSS('position', 'static');
	await expect(content).toHaveCSS('margin-right', '0px');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeVisible();
	await expect(panel).toHaveCSS('position', 'fixed');
	await expect(content).toHaveCSS('margin-right', '240px');

	// Closed on mobile stays closed and gutter-free when widened.
	await page.setViewportSize(MOBILE_VIEWPORT);
	await page.locator('#toggle_right_sidebar').click();
	await expect(panel).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '0px');
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '0px');
});

test('the page contents gutter follows the panel with reduced motion', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/csv/align_center');
	const panel = page.locator('#right_sidebar');
	const showButton = page.locator('#show_right_sidebar');
	const content = page.locator('.document');

	await page.locator('#toggle_right_sidebar').click();
	await expect(panel).toBeHidden();
	await expect(content).toHaveCSS('margin-right', '0px');

	await page.setViewportSize(MOBILE_VIEWPORT);
	await showButton.click();
	await expect(panel).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '0px');

	await page.setViewportSize(DESKTOP_VIEWPORT);
	await expect(panel).toBeVisible();
	await expect(content).toHaveCSS('margin-right', '240px');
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

	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(showButton).toHaveAttribute('aria-expanded', 'false');

	await showButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(hideButton).toHaveAttribute('aria-expanded', 'true');

	await hideButton.click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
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
	const content = page.locator('.content');

	await expect(content).toHaveCSS('margin-left', `${SIDEBAR_WIDTH}px`);
	await page.locator('#toggle_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'true');
	await expect(content).toHaveCSS('margin-left', '0px');

	await page.locator('#show_sidebar').click();
	await expect(sidebar).toHaveAttribute('aria-hidden', 'false');
	await expect(content).toHaveCSS('margin-left', `${SIDEBAR_WIDTH}px`);
});

test('reduced motion toggles the sidebar instantly', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/cmd/');
	const sidebar = page.locator('#sidebar');
	const content = page.locator('.content');

	await page.locator('#toggle_sidebar').click();
	expect(await sidebar.getAttribute('aria-hidden')).toBe('true');
	expect(await content.evaluate((element) => window.getComputedStyle(element).marginLeft)).toBe('0px');

	await page.locator('#show_sidebar').click();
	expect(await sidebar.getAttribute('aria-hidden')).toBe('false');
	expect(await content.evaluate((element) => window.getComputedStyle(element).marginLeft)).toBe(`${SIDEBAR_WIDTH}px`);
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
	// The left rail is 16px wider than the 240px page contents panel, so above
	// the site breakpoint the article column sits 8px right of the viewport
	// center that the top bar uses.
	const ARTICLE_SHIFT = (SIDEBAR_WIDTH - 240) / 2;
	const placements = [
		{ viewport: { width: 1920, height: 1080 }, shift: ARTICLE_SHIFT },
		{ viewport: { width: 412, height: 915 }, shift: 0 },
	];
	for (const { viewport, shift } of placements) {
		await page.setViewportSize(viewport);
		await page.goto('/en/macro/features/macro_ide');
		const logoBox = await page.locator('#site_title a').boundingBox();
		const breadcrumbBox = await page.getByRole('navigation', { name: 'Breadcrumb' }).boundingBox();
		const prevBox = await page.locator('.nextprevious a').first().boundingBox();
		const nextBox = await page.locator('.nextprevious a').last().boundingBox();
		const themeBox = await page.locator('#mode_toggle').boundingBox();
		if (logoBox === null || breadcrumbBox === null || prevBox === null || nextBox === null || themeBox === null) {
			throw new Error('Expected the top bar, breadcrumb, and topic link boxes');
		}
		expect(Math.abs(breadcrumbBox.x - logoBox.x - shift)).toBeLessThanOrEqual(1);
		expect(Math.abs(prevBox.x - logoBox.x - shift)).toBeLessThanOrEqual(1);
		expect(Math.abs(nextBox.x + nextBox.width - themeBox.x - themeBox.width - shift)).toBeLessThanOrEqual(1);
	}
});

test('the top bar is as tall as the site strip', async ({ page }) => {
	// emeditor-site-new's strip is a 32px row plus its 1px bottom border.
	await page.setViewportSize(DESKTOP_VIEWPORT);
	await page.goto('/en/');
	const bar = await page.locator('#top_nav nav').boundingBox();
	const row = await page.locator('#top_nav nav > div').boundingBox();
	if (bar === null || row === null) {
		throw new Error('Expected the top bar and its content row boxes');
	}
	expect(bar.height).toBe(33);
	expect(row.height).toBe(32);
});

test('the search field has an accessible label', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search field is collapsed behind the toggle below the site breakpoint');
	await page.goto('/en/');
	// The header's magnifier button shares the name, so name the textbox role.
	await expect(page.getByRole('textbox', { name: 'Quick search' })).toBeVisible();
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
