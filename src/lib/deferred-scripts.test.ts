import { describe, expect, test } from 'bun:test';
import { deferLayoutScripts } from './deferred-scripts';

const SIDEBAR = '<script defer src="/_astro/sidebar-nav-en.5904d2a648eb.js"></script>';
const MAIN =
	'<script type="module" src="/_astro/HelpLayout.astro_astro_type_script_index_0_lang.BAlBsdE-.js"></script>';
const THEME = '<script>document.documentElement.dataset.mode = "light";</script>';
const JSON_LD = '<script type="application/ld+json">{"@type":"BreadcrumbList"}</script>';
const SEARCH = '<script type="module" src="/_astro/search.astro_astro_type_script_index_0_lang.CXFUpdqL.js"></script>';

const count = (text: string, needle: string): number => {
	return text.split(needle).length - 1;
};

describe('deferLayoutScripts', () => {
	test('moves the sidebar script and the help module into a template', () => {
		const html = `<html><head>${THEME}</head><body><div id="sidebar">${SIDEBAR}</div><main>text</main>${MAIN}</body></html>`;
		const result = deferLayoutScripts(html);
		expect(result.applied).toBe(true);
		expect(result.html).toContain(`<template id="help-deferred-scripts">${SIDEBAR}${MAIN}</template>`);
		expect(result.html).toContain('document.readyState === "loading"');
		const templateStart = result.html.indexOf('<template id="help-deferred-scripts">');
		const templateEnd = result.html.indexOf('</template>', templateStart) + '</template>'.length;
		const outside = result.html.slice(0, templateStart) + result.html.slice(templateEnd);
		expect(outside).not.toContain('sidebar-nav-en');
		expect(outside).not.toContain('HelpLayout.astro');
		expect(result.html.slice(templateEnd)).toContain('<script>(function () {');
	});

	test('leaves a page without the layout scripts untouched', () => {
		const html = '<html><body><noscript><p>Continue</p></noscript></body></html>';
		expect(deferLayoutScripts(html)).toEqual({ html, applied: false });
	});

	test('keeps inline scripts and page-level module scripts in place', () => {
		const html = `<html><head>${THEME}${JSON_LD}</head><body><div id="sidebar">${SIDEBAR}</div><main>results</main>${SEARCH}${MAIN}</body></html>`;
		const result = deferLayoutScripts(html);
		expect(result.applied).toBe(true);
		expect(count(result.html, THEME)).toBe(1);
		expect(count(result.html, JSON_LD)).toBe(1);
		expect(count(result.html, SEARCH)).toBe(1);
		expect(result.html.indexOf(SEARCH)).toBeLessThan(result.html.indexOf('<template'));
	});

	test('matches unquoted attributes in any order', () => {
		const sidebar = '<script src=/_astro/sidebar-nav-ja.abc123.js defer></script>';
		const main = '<script type=module src=/_astro/HelpLayout.astro_astro_type_script_index_0_lang.xyz.js></script>';
		const result = deferLayoutScripts(`<html><body>${sidebar}<p>text</p>${main}</body></html>`);
		expect(result.applied).toBe(true);
		expect(result.html).toContain(`<template id="help-deferred-scripts">${sidebar}${main}</template>`);
	});

	test('throws when only the sidebar script is present', () => {
		const html = `<html><body>${SIDEBAR}<p>text</p></body></html>`;
		expect(() => deferLayoutScripts(html)).toThrow(/no HelpLayout module script/);
	});

	test('throws when only the help module is present', () => {
		const html = `<html><body><p>text</p>${MAIN}</body></html>`;
		expect(() => deferLayoutScripts(html)).toThrow(/no sidebar script/);
	});

	test('does nothing on a second pass', () => {
		const html = `<html><body><div id="sidebar">${SIDEBAR}</div>${MAIN}</body></html>`;
		const first = deferLayoutScripts(html);
		const second = deferLayoutScripts(first.html);
		expect(second.applied).toBe(false);
		expect(second.html).toBe(first.html);
	});
});
