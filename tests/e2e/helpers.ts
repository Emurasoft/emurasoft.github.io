import { test as base, expect, type Page } from '@playwright/test';

/** Wait until the help module has finished its client-side setup. */
export const waitForHelpReady = async (page: Page): Promise<void> => {
	await expect(page.locator('html')).toHaveAttribute('data-help-ready', 'true');
};

/**
 * Fail a test when the page logs an error, raises an uncaught exception, or
 * fails to load a same-origin request. Requests to other origins are ignored
 * because content links to external sites.
 */
export const test = base.extend<{ helpReady: void; pageProblems: void }>({
	// The help module starts after the page has loaded, so a click issued right
	// after navigation could land before its handlers exist. Waiting here keeps
	// every test from having to know that.
	helpReady: [
		async ({ page }, use) => {
			const goto = page.goto.bind(page);
			page.goto = async (url, options) => {
				const response = await goto(url, options);
				await waitForHelpReady(page);
				return response;
			};
			const reload = page.reload.bind(page);
			page.reload = async (options) => {
				const response = await reload(options);
				await waitForHelpReady(page);
				return response;
			};
			await use();
		},
		{ auto: true },
	],
	pageProblems: [
		async ({ page, baseURL }, use) => {
			const problems: string[] = [];
			const origin = new URL(baseURL ?? 'http://127.0.0.1:8787').origin;
			page.on('console', (message) => {
				if (message.type() === 'error') {
					problems.push(`console error: ${message.text()}`);
				}
			});
			page.on('pageerror', (error) => {
				problems.push(`page error: ${error.message}`);
			});
			page.on('requestfailed', (request) => {
				if (new URL(request.url()).origin === origin) {
					const failure = request.failure();
					problems.push(`request failed: ${request.url()} (${failure?.errorText ?? 'unknown'})`);
				}
			});
			await use();
			expect(problems, 'page problems').toEqual([]);
		},
		{ auto: true },
	],
});

export { expect };
