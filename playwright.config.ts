import { defineConfig, devices } from '@playwright/test';

const PORT = 8787;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const isCI = Boolean(process.env.CI);

let reporter = 'list';
let retries = 0;
if (isCI) {
	reporter = 'github';
	retries = 2;
}

export default defineConfig({
	testDir: 'tests/e2e',
	fullyParallel: true,
	forbidOnly: isCI,
	retries,
	reporter,
	use: {
		baseURL: BASE_URL,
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
	webServer: {
		command: `bunx wrangler dev --ip 127.0.0.1 --port ${PORT}`,
		url: `${BASE_URL}/en/`,
		reuseExistingServer: !isCI,
		timeout: 120_000,
		env: { WRANGLER_SEND_METRICS: 'false' },
	},
});
