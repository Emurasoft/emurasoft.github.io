import type { Locator, Page } from '@playwright/test';
import { expect, test } from './helpers';

interface ImageAttributes {
	src: string | null;
	loading: string | null;
	fetchPriority: string | null;
	width: string | null;
	height: string | null;
}

const readAttributes = (image: Locator): Promise<ImageAttributes> =>
	image.evaluate((node) => ({
		src: node.getAttribute('src'),
		loading: node.getAttribute('loading'),
		fetchPriority: node.getAttribute('fetchpriority'),
		width: node.getAttribute('width'),
		height: node.getAttribute('height'),
	}));

const readNaturalSize = (image: Locator): Promise<{ width: number; height: number }> =>
	image.evaluate((node) => {
		const element = node as HTMLImageElement;
		return { width: element.naturalWidth, height: element.naturalHeight };
	});

/** Assert every content image is lazy and declares a positive integer size. */
const expectSizedAndLazy = async (page: Page): Promise<Locator[]> => {
	const images = page.locator('.body img');
	const count = await images.count();
	expect(count).toBeGreaterThan(0);
	const result: Locator[] = [];
	for (let index = 0; index < count; index++) {
		const image = images.nth(index);
		const attributes = await readAttributes(image);
		expect(attributes.loading).toBe('lazy');
		expect(attributes.fetchPriority).toBeNull();
		const width = Number(attributes.width);
		const height = Number(attributes.height);
		expect(Number.isInteger(width) && width > 0).toBe(true);
		expect(Number.isInteger(height) && height > 0).toBe(true);
		result.push(image);
	}
	return result;
};

test('every image on a screenshot page is lazy and reserves its natural size', async ({ page }) => {
	await page.goto('/ja/dlg/character_code_value_dialog/');
	const images = await expectSizedAndLazy(page);
	for (const image of images) {
		const attributes = await readAttributes(image);
		if (attributes.src?.includes('/_images/') !== true) {
			continue;
		}
		const width = Number(attributes.width);
		const height = Number(attributes.height);
		await image.scrollIntoViewIfNeeded();
		await expect.poll(() => image.evaluate((node) => (node as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
		const natural = await readNaturalSize(image);
		expect(width * natural.height).toBe(height * natural.width);
	}
	const screenshot = page.locator('.body img[src="/ja/_images/characterCodeValueDialog.webp"]');
	await expect(screenshot).toHaveAttribute('width', '352');
	await expect(screenshot).toHaveAttribute('height', '191');
});

test('a toolbar icon declares its 16-pixel size', async ({ page }) => {
	await page.goto('/en/cmd/bookmarks/bookmark_clear');
	await expectSizedAndLazy(page);
	const icon = page.locator('.body img[src="/en/_images/bookmarkclear.webp"]');
	await expect(icon).toHaveCount(1);
	await expect(icon).toHaveAttribute('loading', 'lazy');
	await expect(icon).toHaveAttribute('width', '16');
	await expect(icon).toHaveAttribute('height', '16');
});

test('the home-page logo is lazy and keeps its authored size', async ({ page }) => {
	await page.goto('/en/');
	const logo = page.locator('.body img[src="_static/logo-minified-margins.svg"]');
	await expect(logo).toHaveCount(1);
	await expect(logo).toHaveAttribute('loading', 'lazy');
	await expect(logo).toHaveAttribute('width', '300');
	await expect(logo).toHaveAttribute('height', '109');
	await expect(logo).not.toHaveAttribute('fetchpriority');
});
