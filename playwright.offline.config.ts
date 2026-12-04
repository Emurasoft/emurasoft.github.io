import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(process.env.CI);

let reporter = 'list';
let retries = 0;
if (isCI) {
	reporter = 'github';
	retries = 2;
}

/**
 * Tests the local Help archives opened from disk, so there is no web server.
 * Run `bun run local-help` before this suite.
 */
export default defineConfig({
	testDir: 'tests/offline',
	fullyParallel: true,
	forbidOnly: isCI,
	retries,
	reporter,
	use: {
		trace: 'retain-on-failure',
	},
	projects: [
		{
			name: 'desktop-chromium',
			use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
		},
		{
			name: 'mobile-chromium',
			use: { ...devices['Pixel 7'] },
		},
	],
});
