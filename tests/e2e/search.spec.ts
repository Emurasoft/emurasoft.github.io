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
});

test('the search box sits left of the language picker in a centered bar', async ({ page }) => {
	const width = page.viewportSize()?.width ?? 0;
	test.skip(width < 800, 'the search box is hidden below the site breakpoint');
	await page.goto('/en/');
	await expect(page.locator('#top_nav nav > div')).toHaveCSS('max-width', '1310px');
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
