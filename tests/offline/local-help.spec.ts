import { test as base, expect } from '@playwright/test';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANGS } from '../../src/lib/langs';
import { testMessages } from '../i18n';

const HELP_ROOT = resolve('dist/local-help/Help');

/** The file:// URL of one page in the unpacked offline tree. */
const offlineUrl = (lang: string, relative: string): string => {
	return pathToFileURL(resolve(HELP_ROOT, lang, relative)).href;
};

/**
 * Fail a test when the page logs an error or raises an uncaught exception,
 * and when a local file it loads is missing. External requests are ignored
 * because offline pages still link to the web.
 */
const test = base.extend<{ pageProblems: void }>({
	pageProblems: [
		async ({ page }, use) => {
			const problems: string[] = [];
			page.on('console', (message) => {
				if (message.type() === 'error') {
					problems.push(`console error: ${message.text()}`);
				}
			});
			page.on('pageerror', (error) => {
				problems.push(`page error: ${error.message}`);
			});
			page.on('requestfailed', (request) => {
				if (request.url().startsWith('file:')) {
					const failure = request.failure();
					problems.push(`file request failed: ${request.url()} (${failure?.errorText ?? 'unknown'})`);
				}
			});
			await use();
			expect(problems, 'page problems').toEqual([]);
		},
		{ auto: true },
	],
});

for (const lang of LANGS) {
	test(`${lang}: the home page opens from disk with its styles and images`, async ({ page }) => {
		await page.emulateMedia({ colorScheme: 'light' });
		await page.goto(offlineUrl(lang, 'index.html'));

		// Tailwind applied: the canvas color replaces the browser default.
		await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
		await expect(page.locator('#sidebar')).toHaveCount(0);
		await expect(page.locator('#show_sidebar')).toHaveCount(0);

		const image = page.locator('img[src="_static/logo-minified-margins.svg"]');
		await expect(image).toBeVisible();
		const loaded = await image.evaluate((element) => {
			const imageElement = element as HTMLImageElement;
			return imageElement.complete && imageElement.naturalWidth > 0;
		});
		expect(loaded).toBe(true);
	});

	test(`${lang}: the language menu is removed`, async ({ page }) => {
		await page.goto(offlineUrl(lang, 'index.html'));
		await expect(page.locator('#languageDropdown')).toHaveCount(0);
	});

	test(`${lang}: the head keeps only the tags that work from disk`, async ({ page }) => {
		await page.goto(offlineUrl(lang, 'index.html'));
		await expect(page.locator('meta[property^="og:"]')).toHaveCount(0);
		await expect(page.locator('meta[name^="twitter:"]')).toHaveCount(0);
		await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
		await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(0);
		await expect(page.locator('meta[name="description"]')).toHaveCount(0);
		await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
		await expect(page.locator('link[rel="icon"]')).toHaveCount(1);
	});
}

test('the offline pages drop structured data and Pagefind attributes', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(0);
	await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
	await expect(page.locator('[data-pagefind-ignore]')).toHaveCount(0);
});

test('the theme toggle works without a server', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto(offlineUrl('en', 'index.html'));
	const html = page.locator('html');
	const toggle = page.locator('#mode_toggle');
	await expect(html).toHaveAttribute('data-mode', 'light');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'dark');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'darkest');
	await toggle.click();
	await expect(html).toHaveAttribute('data-mode', 'light');
});

test('highlighted code keeps its light and dark colors on disk', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto(offlineUrl('en', 'plugin/structure/active_string_info.html'));
	const token = page.locator('pre.shiki span[class^="s"]').first();
	await expect(token).toHaveCount(1);
	const light = await token.evaluate((element) => getComputedStyle(element).color);
	await page.locator('#mode_toggle').click();
	await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
	const dark = await token.evaluate((element) => getComputedStyle(element).color);
	expect(dark).not.toBe(light);
});

test('a sidebar link opens a section page', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/index.html'));
	const showButton = page.locator('#show_sidebar');
	if (await showButton.isVisible()) {
		await showButton.click();
	}
	await page.locator('#sidebar').getByRole('link', { name: 'History', exact: true }).click();
	await expect(page).toHaveURL(/\/Help\/en\/history\/index\.html$/);
	await expect(page.locator('.body h1')).toHaveText('History');
});

test('the home page section list opens a section page', async ({ page }) => {
	await page.goto(offlineUrl('en', 'index.html'));
	await page.locator('.body a[href="cmd/index.html"]').first().click();
	await expect(page).toHaveURL(/\/Help\/en\/cmd\/index\.html$/);
	await expect(page.locator('.body h1')).toHaveText('Command Reference');
});

test('a leaf page opens and its content links work', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	await expect(page.locator('.body h1')).toHaveText('Align Center command');
	await page.locator('.body a[href="../tools/all_commands.html"]').first().click();
	await expect(page).toHaveURL(/\/Help\/en\/cmd\/tools\/all_commands\.html$/);
	await expect(page.locator('.body h1')).toBeVisible();
});

test('the search form points at the offline search page', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	const action = await page.locator('#searchbox form').getAttribute('action');
	expect(action).toBe('../../search.html');
	await page.goto(offlineUrl('en', 'index.html'));
	await expect(page.locator('#searchbox form')).toHaveAttribute('action', 'search.html');
});

test('the English search page finds and opens pages from disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'search.html'));
	const input = page.locator('#search-page-input');
	await input.fill('command');
	await input.press('Enter');

	const first = page.locator('#search-results li a').first();
	await expect(first).toBeVisible({ timeout: 30_000 });
	await expect(first).toHaveAttribute('href', /\.html$/);
	const href = await first.getAttribute('href');
	expect(href?.startsWith('../')).toBe(false);
	// The status is written after every excerpt has loaded, so leaving the page
	// from here does not abort an in-flight fragment request.
	await expect(page.locator('#search-status')).toContainText('results', { timeout: 30_000 });
	await first.click();
	// Results stay in the page language, so the link opens an English page.
	await page.waitForURL((url) => !url.pathname.endsWith('/search.html'));
	await expect(page.locator('.body h1')).toBeVisible();
});

test('the offline search page loads more results from disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'search.html'));
	const input = page.locator('#search-page-input');
	await input.fill('command');
	await input.press('Enter');

	const items = page.locator('#search-results li');
	const more = page.locator('#search-load-more');
	await expect(items.first()).toBeVisible({ timeout: 30_000 });
	await expect(items).toHaveCount(40);
	await expect(more).toBeVisible();
	await more.click();
	await expect(items).toHaveCount(80, { timeout: 30_000 });
	await expect(page.locator('#search-status')).toContainText('Showing the first 80');
});

test('the top-bar search opens the local Search page with the query', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search box is hidden below the site breakpoint');
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	const input = page.locator('#search-input');
	await expect(input).toBeVisible();
	await input.fill('command');
	await input.press('Enter');
	await expect(page).toHaveURL(/search\.html#q=command$/);
	await expect(page.locator('#search-results li').first()).toBeVisible({ timeout: 30_000 });
});

test('a query with no matches shows the no-results message on disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'search.html'));
	const input = page.locator('#search-page-input');
	await input.fill('"zxqv pagefindnomatch"');
	await input.press('Enter');
	await expect(page.locator('#search-status')).toContainText('No results', { timeout: 30_000 });
	await expect(page.locator('#search-results li')).toHaveCount(0);
});

test('the offline tree embeds the search scripts instead of the raw bundle', () => {
	const names = ['pagefind-runtime.js', 'pagefind-offline-data.js'];
	for (const lang of LANGS) {
		for (const name of names) {
			expect(existsSync(resolve(HELP_ROOT, lang, name)), `${lang}/${name}`).toBe(true);
		}
		expect(existsSync(resolve(HELP_ROOT, lang, 'pagefind')), `${lang}/pagefind`).toBe(false);
	}
});

test('the offline archive leaves out the third-party license page', () => {
	for (const lang of LANGS) {
		expect(existsSync(resolve(HELP_ROOT, lang, 'about/thirdPartyLicenses.html')), lang).toBe(false);
	}
	expect(existsSync(resolve(HELP_ROOT, 'en', 'about/index.html'))).toBe(true);
});

test('the About page sidebar has no license link on disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'about/index.html'));
	await expect(page.locator('#sidebar a[href*="thirdPartyLicenses"]')).toHaveCount(0);
});

test('the shared chrome script draws the page around the content', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	await expect(page.locator('#top_nav')).toHaveCount(1);
	await expect(page.locator('.sphinxsidebarwrapper > ul')).toHaveCount(1);
	await expect(page.locator('#right_sidebar .page_toc')).toHaveCount(1);
	// The contents list is built when the deferred bundle evaluates, so it
	// proves the injected shell was in place before that point.
	await expect(page.locator('#right_sidebar .page_toc a').first()).toHaveCount(1);
	await expect(page.locator('div.footer')).toHaveCount(1);
	await expect(page.locator('#mode_toggle')).toBeVisible();
});

test('the search page header has no search box', async ({ page }) => {
	await page.goto(offlineUrl('en', 'search.html'));
	await expect(page.locator('#top_nav')).toHaveCount(1);
	await expect(page.locator('#searchbox')).toHaveCount(0);
});

test('the sidebar draws the current branch from the shared script on disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'cmd/csv/align_center.html'));
	const current = page.locator('#sidebar a[aria-current="page"]');
	await expect(current).toHaveCount(1);
	await expect(current).toHaveAttribute('href', /\/Help\/en\/cmd\/csv\/index\.html$/);
});

test('the skip link moves focus to the content from disk', async ({ page }) => {
	await page.goto(offlineUrl('en', 'index.html'));
	await page.keyboard.press('Tab');
	const link = page.locator('a[href="#main-content"]');
	await expect(link).toBeFocused();
	await expect(link).toHaveText(testMessages('en').nav.skip_to_content);
	await page.keyboard.press('Enter');
	await expect(page.locator('#main-content')).toBeFocused();
});
