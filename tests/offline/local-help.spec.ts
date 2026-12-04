import { test as base, expect } from '@playwright/test';
import { unzipSync } from 'fflate';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { buildConfigScript } from '../../scripts/lib/search-offline';
import { LANGS } from '../../src/lib/langs';

const HELP_ROOT = resolve('dist/local-help/Help');

/** The file:// URL of one page in the unpacked offline tree. */
function offlineUrl(lang: string, relative: string): string {
	return pathToFileURL(resolve(HELP_ROOT, lang, relative)).href;
}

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
		await expect(page.locator('#sidebar')).toHaveCount(1);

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
}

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

test('a sidebar link opens a section page', async ({ page }) => {
	await page.goto(offlineUrl('en', 'index.html'));
	const showButton = page.locator('#show_sidebar');
	if (await showButton.isVisible()) {
		await showButton.click();
	}
	await page.locator('#sidebar a[href="cmd/index.html"]').click();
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
	// The status is written after every excerpt has loaded, so leaving the page
	// from here does not abort an in-flight fragment request.
	await expect(page.locator('#search-status')).toContainText('results', { timeout: 30_000 });
	await first.click();
	// The top result can be in any language, so only require a content page.
	await page.waitForURL((url) => !url.pathname.endsWith('/search.html'));
	await expect(page.locator('.body h1')).toBeVisible();
});

test('an English search on disk can open a Japanese page', async ({ page }) => {
	await page.goto(offlineUrl('en', 'search.html'));
	const input = page.locator('#search-page-input');
	await input.fill('マクロ');
	await input.press('Enter');

	const link = page.locator('#search-results li a[href^="../ja/"]').first();
	await expect(link).toBeVisible({ timeout: 30_000 });
	await expect(page.locator('#search-status')).toContainText('results', { timeout: 30_000 });
	await link.click();
	await expect(page).toHaveURL(/\/Help\/ja\//);
	await expect(page.locator('.body h1')).toBeVisible();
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

function zipEntry(archiveName: string, path: string): string {
	const archive = unzipSync(new Uint8Array(readFileSync(resolve('dist/local-help', archiveName))));
	if (!(path in archive)) {
		throw new Error(`${archiveName} has no ${path}`);
	}
	return new TextDecoder().decode(archive[path]);
}

test('each archive configures search for the languages it contains', () => {
	expect(zipEntry('en.zip', 'Help/en/local-search-config.js')).toBe(buildConfigScript(['en']));
	const combined = buildConfigScript(LANGS);
	for (const lang of LANGS) {
		expect(zipEntry('archive.zip', `Help/${lang}/local-search-config.js`)).toBe(combined);
	}
});

test('the offline tree embeds the search scripts instead of the raw bundle', () => {
	const names = ['pagefind-runtime.js', 'pagefind-offline-data.js', 'local-search-config.js'];
	for (const lang of LANGS) {
		for (const name of names) {
			expect(existsSync(resolve(HELP_ROOT, lang, name)), `${lang}/${name}`).toBe(true);
		}
		expect(existsSync(resolve(HELP_ROOT, lang, 'pagefind')), `${lang}/pagefind`).toBe(false);
	}
});
