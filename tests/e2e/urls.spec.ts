import { expect, test } from './helpers';

test('a .html request redirects to the extensionless URL', async ({ request }) => {
	const response = await request.get('/en/cmd/csv/align_center.html', { maxRedirects: 0 });
	expect(response.status()).toBe(307);
	const location = response.headers().location;
	expect(new URL(location, 'http://127.0.0.1:8787').pathname).toBe('/en/cmd/csv/align_center');
});

test('a legacy flat URL loads its target', async ({ page }) => {
	// The redirect stub points at the production origin, so send the browser
	// back to the local server before it leaves.
	await page.route('https://help.emeditor.com/**', async (route) => {
		const url = new URL(route.request().url());
		await route.fulfill({
			status: 302,
			headers: { location: `http://127.0.0.1:8787${url.pathname}${url.search}` },
		});
	});
	await page.goto('/en/cmd_csv_align_center.html');
	await page.waitForURL('**/en/cmd/csv/align_center');
	await expect(page.locator('.body h1').first()).toHaveText('Align Center command');
});
