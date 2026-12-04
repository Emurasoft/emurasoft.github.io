import { expect, test } from './helpers';

test('a .html request redirects to the extensionless URL', async ({ request }) => {
	const response = await request.get('/en/cmd/csv/align_center.html', { maxRedirects: 0 });
	expect(response.status()).toBe(307);
	const location = response.headers().location;
	expect(new URL(location, 'http://127.0.0.1:8787').pathname).toBe('/en/cmd/csv/align_center');
});

test('a legacy flat URL redirects to its target', async ({ request, page }) => {
	const response = await request.get('/en/cmd_csv_align_center.html', { maxRedirects: 0 });
	expect(response.status()).toBe(301);
	expect(new URL(response.headers().location).pathname).toBe('/en/cmd/csv/align_center');

	await page.goto('/en/cmd_csv_align_center.html');
	await page.waitForURL('**/en/cmd/csv/align_center');
	await expect(page.locator('.body h1').first()).toHaveText('Align Center command');
});

test('an extensionless legacy URL is not redirected', async ({ request }) => {
	const response = await request.get('/en/cmd_csv_align_center', { maxRedirects: 0 });
	expect(response.status()).toBe(404);
});
