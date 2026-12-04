import { test as base, expect } from '@playwright/test';

/**
 * Fail a test when the page logs an error, raises an uncaught exception, or
 * fails to load a same-origin request. Requests to other origins are ignored
 * because content links to external sites.
 */
export const test = base.extend<{ pageProblems: void }>({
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
