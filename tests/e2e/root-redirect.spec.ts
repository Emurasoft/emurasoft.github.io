import { test as plainTest } from '@playwright/test';
import { expect, test } from './helpers';

interface RedirectCase {
	locale: string;
	path: string;
	htmlLang: string;
}

const CASES: RedirectCase[] = [
	{ locale: 'ja-JP', path: '/ja/', htmlLang: 'ja' },
	{ locale: 'ko-KR', path: '/ko/', htmlLang: 'ko' },
	{ locale: 'zh-CN', path: '/zh-cn/', htmlLang: 'zh-CN' },
	{ locale: 'zh-TW', path: '/zh-tw/', htmlLang: 'zh-TW' },
	{ locale: 'fr-FR', path: '/en/', htmlLang: 'en' },
];

for (const item of CASES) {
	test.describe(item.locale, () => {
		test.use({ locale: item.locale });

		test(`a ${item.locale} browser reaches ${item.path}`, async ({ page }) => {
			await page.goto('/');
			await page.waitForURL(item.path);
			await expect(page.locator('html')).toHaveAttribute('lang', item.htmlLang);
		});
	});
}

test('a weighted header reaches the highest weighted supported language', async ({ request }) => {
	const response = await request.get('/', {
		headers: { 'Accept-Language': 'fr-FR,fr;q=0.9,ja;q=0.5' },
		maxRedirects: 0,
	});
	expect(response.status()).toBe(302);
	expect(new URL(response.headers().location, 'http://127.0.0.1:8787').pathname).toBe('/ja/');
});

test('the root responds with a temporary redirect that varies by language', async ({ request }) => {
	const response = await request.get('/', {
		headers: { 'Accept-Language': 'ja-JP' },
		maxRedirects: 0,
	});
	expect(response.status()).toBe(302);
	const location = new URL(response.headers().location, 'http://127.0.0.1:8787');
	expect(location.pathname).toBe('/ja/');
	expect(response.headers().vary).toContain('Accept-Language');
});

test('the root redirect drops the query string', async ({ request }) => {
	const response = await request.get('/?from=x', {
		headers: { 'Accept-Language': 'ja' },
		maxRedirects: 0,
	});
	const location = new URL(response.headers().location, 'http://127.0.0.1:8787');
	expect(location.pathname).toBe('/ja/');
	expect(location.search).toBe('');
});

// Without JavaScript the help module never runs, so this block uses the plain
// test instead of the shared one that waits for help readiness.
plainTest.describe('without JavaScript', () => {
	plainTest.use({ javaScriptEnabled: false, locale: 'ja-JP' });

	plainTest('the server sends the browser to its language', async ({ page }) => {
		await page.goto('/');
		await page.waitForURL('/ja/');
		await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
	});
});
