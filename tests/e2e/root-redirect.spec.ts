import { expect, test } from './helpers';

interface RedirectCase {
	locale: string;
	path: string;
	htmlLang: string;
}

const CASES: RedirectCase[] = [{ locale: 'ja-JP', path: '/ja/', htmlLang: 'ja' }];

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

test('the root redirects by language weight, temporarily, and drops the query string', async ({ request }) => {
	const response = await request.get('/?from=x', {
		headers: { 'Accept-Language': 'fr-FR,fr;q=0.9,ja;q=0.5' },
		maxRedirects: 0,
	});
	expect(response.status()).toBe(302);
	const location = new URL(response.headers().location, 'http://127.0.0.1:8787');
	expect(location.pathname).toBe('/ja/');
	expect(location.search).toBe('');
	expect(response.headers().vary).toContain('Accept-Language');
});
