import type { Page } from '@playwright/test';
import { LANGS, type Lang } from '../../src/lib/langs';
import { testMessages } from '../i18n';
import { expect, test } from './helpers';

interface BreadcrumbListJsonLd {
	'@context': string;
	'@type': string;
	itemListElement: {
		'@type': string;
		position: number;
		name: string;
		item: string;
	}[];
}

const readBreadcrumbJsonLd = async (page: Page): Promise<BreadcrumbListJsonLd | null> => {
	const scripts = await page
		.locator('head script[type="application/ld+json"]')
		.evaluateAll((nodes) => nodes.map((node) => node.textContent));
	expect(scripts.length).toBeLessThanOrEqual(1);
	if (scripts.length === 0) {
		return null;
	}
	return JSON.parse(scripts[0]) as BreadcrumbListJsonLd;
};

interface HomeCase {
	lang: Lang;
	heading: string;
}

const HOMES: HomeCase[] = [
	{ lang: 'en', heading: 'EmEditor Help' },
	{ lang: 'ja', heading: 'EmEditor ヘルプ' },
	{ lang: 'ko', heading: '엠에디터 도움말' },
	{ lang: 'zh-cn', heading: 'EmEditor 帮助' },
	{ lang: 'zh-tw', heading: 'EmEditor 說明' },
];

for (const home of HOMES) {
	test(`the ${home.lang} home page loads`, async ({ page }) => {
		const messages = testMessages(home.lang);
		const response = await page.goto(`/${home.lang}/`);
		expect(response?.status()).toBe(200);
		await expect(page.locator('html')).toHaveAttribute('lang', messages.html.lang);
		await expect(page).toHaveTitle(`${home.heading} – ${messages.site.title_suffix}`);
		await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
			'href',
			`https://help.emeditor.com/${home.lang}/`,
		);
		await expect(page.locator('.body h1').first()).toHaveText(home.heading);
		await expect(page.locator('#sidebar')).toHaveCount(0);
		await expect(page.locator('#show_sidebar')).toHaveCount(0);
		await expect(page.locator('#right_sidebar')).toHaveCount(0);
		await expect(page.locator('#show_right_sidebar')).toHaveCount(0);
		await expect(page.locator('.document')).not.toHaveClass(/\bmr-sidebar\b/);
		await expect(page.locator('.body .toctree-wrapper a').first()).toBeVisible();
		await expect(page.locator('#languageDropdown-title')).toHaveText(messages.language.name);
	});
}

for (const home of HOMES) {
	test(`the ${home.lang} home page declares its translations and preview`, async ({ page }) => {
		const messages = testMessages(home.lang);
		await page.goto(`/${home.lang}/`);
		const canonical = `https://help.emeditor.com/${home.lang}/`;
		const fullTitle = `${home.heading} – ${messages.site.title_suffix}`;
		await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', messages.site.title_suffix);
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', fullTitle);
		await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
		await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', canonical);
		await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', messages.html.og_locale);
		await expect(page.locator('meta[property="og:locale:alternate"]')).toHaveCount(LANGS.length - 1);
		await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary');
		await expect(page.locator('meta[property="og:description"]')).toHaveCount(0);
		await expect(page.locator('meta[name="twitter:title"]')).toHaveCount(0);
		await expect(page.locator('meta[name="twitter:description"]')).toHaveCount(0);
		await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(LANGS.length + 1);
		await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
			'href',
			'https://help.emeditor.com/en/',
		);
		await expect(page.locator('meta[property^="og:image"]')).toHaveCount(0);
	});
}

test('a page without every translation lists only the languages that have it', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
	const hreflangs = await page
		.locator('link[rel="alternate"][hreflang]')
		.evaluateAll((links) => links.map((link) => link.getAttribute('hreflang')));
	expect(hreflangs).toEqual([
		'en',
		'ja',
		testMessages('zh-cn').html.lang,
		testMessages('zh-tw').html.lang,
		'x-default',
	]);
});

test('a nested page declares its breadcrumb trail as structured data', async ({ page }) => {
	await page.goto('/en/cmd/csv/align_center');
	const schema = await readBreadcrumbJsonLd(page);
	expect(schema).not.toBeNull();
	if (schema === null) {
		return;
	}
	expect(schema['@context']).toBe('https://schema.org');
	expect(schema['@type']).toBe('BreadcrumbList');
	const positions = schema.itemListElement.map((item) => item.position);
	expect(positions).toEqual([1, 2, 3]);
	expect(schema.itemListElement.at(-1)?.item).toBe('https://help.emeditor.com/en/cmd/csv/align_center');
	for (const item of schema.itemListElement) {
		expect(item.item.startsWith('https://help.emeditor.com/')).toBe(true);
	}
	const visibleLinks = page.locator('.breadcrumbs ol > li > a');
	expect(schema.itemListElement).toHaveLength((await visibleLinks.count()) + 1);
});

test('breadcrumb structured data uses the page language', async ({ page }) => {
	await page.goto('/ja/cmd/bookmarks/bookmark_toggle');
	const schema = await readBreadcrumbJsonLd(page);
	expect(schema).not.toBeNull();
	if (schema === null) {
		return;
	}
	const visibleNames = await page.locator('.breadcrumbs ol > li > a').allTextContents();
	expect(schema.itemListElement.map((item) => item.name).slice(0, -1)).toEqual(visibleNames.map((name) => name.trim()));
	const heading = await page.locator('.body h1').first().textContent();
	expect(schema.itemListElement.at(-1)?.name).toBe(heading?.trim());
});

test('the home page declares no breadcrumb structured data', async ({ page }) => {
	await page.goto('/en/');
	expect(await page.locator('head script[type="application/ld+json"]').count()).toBe(0);
});

interface PageCase {
	lang: Lang;
	path: string;
}

const PAGES: PageCase[] = [
	{ lang: 'en', path: '/en/cmd/' },
	{ lang: 'ja', path: '/ja/cmd/' },
	{ lang: 'en', path: '/en/cmd/csv/align_center' },
	{ lang: 'ja', path: '/ja/cmd/bookmarks/bookmark_toggle' },
	{ lang: 'en', path: '/en/macro/auto_save_prop/enabled' },
	{ lang: 'en', path: '/en/features/active_script' },
];

for (const item of PAGES) {
	test(`${item.path} loads without page errors`, async ({ page }) => {
		const messages = testMessages(item.lang);
		const response = await page.goto(item.path);
		expect(response?.status()).toBe(200);
		await expect(page.locator('html')).toHaveAttribute('lang', messages.html.lang);
		await expect(page).toHaveTitle(new RegExp(`– ${messages.site.title_suffix}$`));
		await expect(page.locator('.body h1').first()).toBeVisible();
		await expect(page.locator('.sphinxsidebar')).toHaveCount(1);
	});
}
