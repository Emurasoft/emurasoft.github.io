import { expect, test } from './helpers';

interface RedirectCase {
	language: string;
	path: string;
	htmlLang: string;
}

const CASES: RedirectCase[] = [
	{ language: 'ja-JP', path: '/ja/', htmlLang: 'ja' },
	{ language: 'ko', path: '/ko/', htmlLang: 'ko' },
	{ language: 'zh-cn', path: '/zh-cn/', htmlLang: 'zh-CN' },
	{ language: 'zh-hant', path: '/zh-tw/', htmlLang: 'zh-TW' },
	{ language: 'fr-FR', path: '/en/', htmlLang: 'en' },
];

for (const item of CASES) {
	test(`a ${item.language} browser reaches ${item.path}`, async ({ page }) => {
		await page.addInitScript((language) => {
			Object.defineProperty(navigator, 'language', { get: () => language });
		}, item.language);
		await page.goto('/', { waitUntil: 'commit' });
		await page.waitForURL(item.path);
		await expect(page.locator('html')).toHaveAttribute('lang', item.htmlLang);
	});
}

test('the root page offers a noscript refresh and fallback link', async ({ request }) => {
	const response = await request.get('/');
	const html = await response.text();
	expect(html).toContain('<meta http-equiv="refresh" content="0;url=/en/">');
	expect(html).toContain('<a href="/en/">Continue to EmEditor Help</a>');
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the noscript refresh reaches the default language', async ({ page }) => {
		await page.goto('/', { waitUntil: 'commit' });
		await page.waitForURL('/en/');
		await expect(page.locator('html')).toHaveAttribute('lang', 'en');
	});
});
