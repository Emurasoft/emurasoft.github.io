import type { Locator, Page } from '@playwright/test';
import { expect, test } from './helpers';

const MULTI_LINE_PAGE = '/en/macro/auto_save_prop/enabled';
const PLAIN_BLOCK_PAGE = '/en/macro/document/convert_csv';
const SINGLE_LINE_PAGE = '/en/cmd/bookmarks/bookmark_clear';
const INLINE_CODE_PAGE = '/en/dlg/customize/proxy';
const JAPANESE_PAGE = '/ja/macro/auto_save_prop/enabled';

const blocks = (page: Page): Locator => page.locator('[data-code-copy]');

const firstButton = (page: Page): Locator => blocks(page).first().locator('button');

const readClipboard = async (page: Page): Promise<string> => {
	const text = await page.evaluate(() => navigator.clipboard.readText());
	// Chromium writes LF as CRLF to the Windows clipboard; normalize so the
	// assertion is about the copied text, not the platform's separators.
	return text.replaceAll('\r\n', '\n');
};

const isDesktop = (): boolean => test.info().project.name === 'desktop-chromium';

test('adds a copy button to a two-line block', async ({ page }) => {
	await page.goto(MULTI_LINE_PAGE);

	await expect(blocks(page).first().locator('button')).toHaveAttribute('aria-label', 'Copy');
	await expect(firstButton(page)).toBeVisible();
});

test('adds a copy button to a single-line block', async ({ page }) => {
	await page.goto(SINGLE_LINE_PAGE);

	await expect(firstButton(page)).toBeVisible();
	await expect(firstButton(page)).toHaveAttribute('aria-label', 'Copy');
});

test('leaves inline code alone', async ({ page }) => {
	await page.goto(INLINE_CODE_PAGE);

	await expect(page.locator('.body :not(pre) > code').first()).toBeVisible();
	await expect(blocks(page)).toHaveCount(0);
});

test('reveals the button on hover', async ({ page }) => {
	test.skip(!isDesktop(), 'Touch devices show the button without hover.');

	await page.goto(MULTI_LINE_PAGE);
	const button = firstButton(page);

	await expect(button).toHaveCSS('opacity', '0');
	await blocks(page).first().hover();
	await expect(button).toHaveCSS('opacity', '1');
});

test('reveals the button on keyboard focus', async ({ page }) => {
	await page.goto(MULTI_LINE_PAGE);
	const block = blocks(page).first();
	const button = block.locator('button');

	await block.locator('pre').focus();
	await expect(button).toHaveCSS('opacity', '1');
	await page.keyboard.press('Tab');
	await expect(button).toBeFocused();
});

test('copies a highlighted block without the trailing newline', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto(MULTI_LINE_PAGE);
	const button = firstButton(page);

	await blocks(page).first().hover();
	await button.click();

	await expect.poll(() => readClipboard(page)).toBe('b = object.Enabled;\nobject.Enabled = b;');
	await expect(button).toHaveAttribute('aria-label', 'Copied');
	await expect(button.locator('svg[data-icon="copied"]')).toHaveCount(1);
	await expect(button).toHaveAttribute('aria-label', 'Copy', { timeout: 4000 });
});

test('copies a block without a language', async ({ page, context }) => {
	await context.grantPermissions(['clipboard-read', 'clipboard-write']);
	await page.goto(PLAIN_BLOCK_PAGE);

	await blocks(page).filter({ hasText: 'Madrid Spain' }).locator('button').click();

	await expect.poll(() => readClipboard(page)).toBe('Madrid Spain   100\nParis  France  101');
});

test('uses the page language for the label', async ({ page }) => {
	await page.goto(JAPANESE_PAGE);

	await expect(firstButton(page)).toHaveAttribute('aria-label', 'コピー');
});

test('shows the button without hover on touch', async ({ page }) => {
	test.skip(isDesktop(), 'Hover reveals the button on desktop.');

	await page.goto(MULTI_LINE_PAGE);

	await expect(firstButton(page)).toHaveCSS('opacity', '1');
});
