import type { Page } from '@playwright/test';
import { expect, test } from './helpers';

/** A page whose 16-column table was wider than a phone viewport. */
const WIDE_TABLE_PAGE = '/en/howto/edit/special_char_sample';

interface TableMetrics {
	pageScrollWidth: number;
	pageClientWidth: number;
	mainRight: number;
	tables: {
		scrollWidth: number;
		clientWidth: number;
		right: number;
	}[];
}

const readTableMetrics = (page: Page): Promise<TableMetrics> => {
	return page.evaluate(() => {
		const main = document.getElementById('main-content');
		if (main === null) {
			throw new Error('Expected the article column');
		}
		const mainRight = main.getBoundingClientRect().right;
		const tables = [...document.querySelectorAll<HTMLTableElement>('.body table')].map((table) => {
			const box = table.getBoundingClientRect();
			return { scrollWidth: table.scrollWidth, clientWidth: table.clientWidth, right: box.right };
		});
		return {
			pageScrollWidth: document.documentElement.scrollWidth,
			pageClientWidth: document.documentElement.clientWidth,
			mainRight,
			tables,
		};
	});
};

test('a wide table scrolls inside the article on a phone', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 800 });
	await page.goto(WIDE_TABLE_PAGE);
	const metrics = await readTableMetrics(page);

	expect(metrics.pageScrollWidth).toBeLessThanOrEqual(metrics.pageClientWidth);
	expect(metrics.tables.some((table) => table.scrollWidth > table.clientWidth)).toBe(true);
	for (const table of metrics.tables) {
		expect(table.right).toBeLessThanOrEqual(metrics.mainRight + 1);
	}
});

test('a wide table stays inside the article column on desktop', async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 800 });
	await page.goto(WIDE_TABLE_PAGE);
	const metrics = await readTableMetrics(page);

	expect(metrics.tables.some((table) => table.scrollWidth > table.clientWidth)).toBe(true);
	for (const table of metrics.tables) {
		expect(table.right).toBeLessThanOrEqual(metrics.mainRight + 1);
	}
});
