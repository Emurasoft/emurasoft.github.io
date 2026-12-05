import { LANGS, type Lang } from '../../src/lib/langs';
import { testMessages } from '../i18n';
import { expect, test } from './helpers';

const TERMS: Record<Lang, string> = {
	en: 'command',
	ja: 'マクロ',
	ko: '명령',
	'zh-cn': '命令',
	'zh-tw': '命令',
};

for (const lang of LANGS) {
	test(`the ${lang} search page finds pages in its language`, async ({ page }) => {
		const messages = testMessages(lang);
		const term = TERMS[lang];
		const response = await page.goto(`/${lang}/search?q=${encodeURIComponent(term)}`);
		expect(response?.status()).toBe(200);
		await expect(page).toHaveTitle(`${messages.search.page_title} – ${messages.site.title_suffix}`);
		await expect(page.locator('#search-documentation')).toHaveText(messages.search.page_title);
		await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
		await expect(page.locator('.searchbox_wrapper')).toHaveCount(0);

		await expect(page.locator('#search-results li').first()).toBeVisible({ timeout: 30_000 });
		await expect(page.locator('#search-status')).toContainText(term);
		await expect(page.locator('#search-results')).toHaveAttribute('data-search-languages', lang);
		await expect(page.locator('#search-results li span')).toHaveCount(0);
		const hrefs = await page
			.locator('#search-results li a')
			.evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
		for (const href of hrefs) {
			expect(href.startsWith(`/${lang}/`)).toBe(true);
		}
	});
}

test('an English search opens a served English page', async ({ page }) => {
	await page.goto(`/en/search?q=${encodeURIComponent('command')}`);
	const first = page.locator('#search-results li a').first();
	await expect(first).toBeVisible({ timeout: 30_000 });
	// The status is written after every excerpt has loaded, so leaving the page
	// from here does not abort an in-flight fragment request.
	await expect(page.locator('#search-status')).toContainText('results', { timeout: 30_000 });
	await expect(first).toHaveAttribute('href', /^\/en\//);
	await first.click();
	await expect(page).toHaveURL(/\/en\//);
	expect(page.url()).not.toContain('.html');
	await expect(page.locator('.body h1')).toBeVisible();
});

test('an exact command title ranks its page first', async ({ page }) => {
	const query = 'Clear All Bookmarks in This Document command';
	await page.goto(`/en/search?q=${encodeURIComponent(query)}`);
	const first = page.locator('#search-results li a').first();
	await expect(first).toBeVisible({ timeout: 30_000 });
	await expect(first).toHaveAttribute('href', '/en/cmd/bookmarks/bookmark_clear');
});

test('a query with no matches shows the no-results message', async ({ page }) => {
	// Quoted phrases skip the typo tolerance that a single nonsense word gets.
	const query = '"zxqv pagefindnomatch"';
	await page.goto(`/en/search?q=${encodeURIComponent(query)}`);
	await expect(page.locator('#search-status')).toContainText('No results', { timeout: 30_000 });
	await expect(page.locator('#search-results li')).toHaveCount(0);
	await expect(page.locator('#search-load-more')).toBeHidden();
});

test('the search page appends more results without leaving the page', async ({ page }) => {
	await page.goto(`/en/search?q=${encodeURIComponent('command')}`);
	const items = page.locator('#search-results li');
	const more = page.locator('#search-load-more');
	const status = page.locator('#search-status');

	await expect(items.first()).toBeVisible({ timeout: 30_000 });
	await expect(items).toHaveCount(40);
	await expect(status).toContainText('Showing the first 40');
	await expect(more).toBeVisible();
	await expect(page.locator('#search-results #search-load-more')).toHaveCount(0);

	const firstHref = await items.first().locator('a').getAttribute('href');
	const url = page.url();
	await more.click();

	await expect(items).toHaveCount(80, { timeout: 30_000 });
	await expect(status).toContainText('Showing the first 80');
	expect(page.url()).toBe(url);
	expect(await items.first().locator('a').getAttribute('href')).toBe(firstHref);

	await more.click();
	await expect(items).toHaveCount(120, { timeout: 30_000 });
	await expect(status).toContainText('Showing the first 120');
});

test('the search box sits left of the language picker in a centered bar', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search field is collapsed behind the toggle below the site breakpoint');
	await page.goto('/en/');
	await expect(page.locator('#top_nav nav > div')).toHaveCSS('max-width', '1310px');
	await expect(page.locator('#search_toggle')).toBeHidden();
	const search = page.locator('#searchbox');
	const language = page.locator('#languageDropdown-title');
	await expect(search).toBeVisible();
	const searchBox = await search.boundingBox();
	const languageBox = await language.boundingBox();
	expect(searchBox).not.toBeNull();
	expect(languageBox).not.toBeNull();
	if (searchBox && languageBox) {
		expect(searchBox.x).toBeLessThan(languageBox.x);
	}
});

test('the header search expands and submits below the site breakpoint', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width >= 800, 'the expanding panel is only shown below the site breakpoint');
	await page.goto('/en/');
	const toggle = page.locator('#search_toggle');
	const searchbox = page.locator('#searchbox');
	const input = page.locator('#search-input');

	await expect(toggle).toBeVisible();
	await expect(searchbox).toBeHidden();
	await toggle.click();
	await expect(searchbox).toBeVisible();
	await expect(toggle).toHaveAttribute('aria-expanded', 'true');
	await expect(input).toBeFocused();

	await page.keyboard.press('Escape');
	await expect(searchbox).toBeHidden();
	await expect(toggle).toHaveAttribute('aria-expanded', 'false');
	await expect(toggle).toBeFocused();

	await toggle.click();
	await input.fill('command');
	await input.press('Enter');
	await expect(page).toHaveURL(/\/en\/search\?q=command$/);
	await expect(page.locator('#search-results li a').first()).toBeVisible({ timeout: 30_000 });
});

test('the top bar search button fills the field box', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search field is collapsed behind the toggle below the site breakpoint');
	await page.goto('/en/');
	const inputBox = await page.locator('#search-input').boundingBox();
	const buttonBox = await page.locator('#searchbox button').boundingBox();
	expect(inputBox).not.toBeNull();
	expect(buttonBox).not.toBeNull();
	if (inputBox === null || buttonBox === null) {
		return;
	}
	expect(buttonBox.height).toBeCloseTo(inputBox.height, 0);
	expect(buttonBox.y).toBeCloseTo(inputBox.y, 0);
});

test('the Search page button fills the field box', async ({ page }) => {
	await page.goto('/en/search');
	const inputBox = await page.locator('#search-page-input').boundingBox();
	const buttonBox = await page.locator('#search-form button').boundingBox();
	expect(inputBox).not.toBeNull();
	expect(buttonBox).not.toBeNull();
	if (inputBox === null || buttonBox === null) {
		return;
	}
	expect(buttonBox.height).toBeCloseTo(inputBox.height, 0);
	expect(buttonBox.y).toBeCloseTo(inputBox.y, 0);
});

test('the Search page shows no search toggle', async ({ page }) => {
	await page.goto('/en/search');
	await expect(page.locator('#search_toggle')).toHaveCount(0);
	await expect(page.locator('#searchbox')).toHaveCount(0);
});
