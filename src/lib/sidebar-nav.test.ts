import { describe, expect, test } from 'bun:test';
import { createHash } from 'node:crypto';
import type { Nav, NavNode } from './nav';
import {
	filterSidebarNavSource,
	parseSidebarNavSource,
	serializeSidebarSections,
	sidebarNavSource,
	sidebarNavSrc,
} from './sidebar-nav';
import { getSiteDataSync } from './site';

const internal = (text: string, href: string): NavNode => {
	return { text, href, external: false, docname: null };
};

const external = (text: string, href: string): NavNode => {
	return { text, href, external: true, docname: null };
};

const navWith = (sections: Record<string, NavNode[]>): Nav => {
	return { topLevel: [], sections, parents: new Map(), order: [] };
};

const sourceWith = (payload: string, runtime = 'runtime'): string => {
	return `window.__HELP_NAV=${payload};\n${runtime}\n`;
};

describe('serializeSidebarSections', () => {
	test('writes internal and external links as tuples', () => {
		const nav = navWith({
			'/en/cmd/': [internal('Command Reference', '/en/cmd/'), external('Website', 'https://example.com/')],
		});
		expect(serializeSidebarSections(nav)).toEqual({
			'/en/cmd/': [
				['Command Reference', '/en/cmd/'],
				['Website', 'https://example.com/', 1],
			],
		});
	});

	test('omits sections without children', () => {
		const nav = navWith({ '/en/cmd/': [internal('Align Center', '/en/cmd/csv/align_center')], '/en/purchase/': [] });
		expect(Object.keys(serializeSidebarSections(nav))).toEqual(['/en/cmd/']);
	});
});

describe('sidebarNavSource', () => {
	test('carries the same sections the build serializes', () => {
		const source = sidebarNavSource('en');
		const expected = serializeSidebarSections(getSiteDataSync('en').nav);
		expect(parseSidebarNavSource(source)).toEqual(expected);
		expect(source.startsWith('window.__HELP_NAV=')).toBe(true);
		expect(source.endsWith('\n')).toBe(true);
	});
});

describe('sidebarNavSrc', () => {
	test('uses a content hash of the source', () => {
		const source = sidebarNavSource('en');
		const hash = createHash('sha256').update(source, 'utf8').digest('hex').slice(0, 12);
		expect(sidebarNavSrc('en')).toBe(`/_astro/sidebar-nav-en.${hash}.js`);
		expect(sidebarNavSrc('ja')).toMatch(/^\/_astro\/sidebar-nav-ja\.[0-9a-f]{12}\.js$/);
	});
});

describe('parseSidebarNavSource', () => {
	test('escapes a less-than sign so the source stays safe to inline', () => {
		const source = 'window.__HELP_NAV={"/en/cmd/":[["a<b","/en/cmd/a"]]};\n';
		const filtered = filterSidebarNavSource(source, '/en/cmd/missing');
		expect(filtered).not.toContain('a<b');
		expect(parseSidebarNavSource(filtered)['/en/cmd/'][0][0]).toBe('a<b');
	});
});

describe('filterSidebarNavSource', () => {
	test('removes the link from every section and leaves the runtime alone', () => {
		const source = sourceWith(
			'{"/en/a/":[["One","/en/a/one"],["Gone","/en/a/gone"]],"/en/b/":[["Gone","/en/a/gone"],["Two","/en/b/two",1]]}',
		);
		const filtered = filterSidebarNavSource(source, '/en/a/gone');
		expect(parseSidebarNavSource(filtered)).toEqual({
			'/en/a/': [['One', '/en/a/one']],
			'/en/b/': [['Two', '/en/b/two', 1]],
		});
		expect(filtered.slice(filtered.indexOf(';\n'))).toBe(source.slice(source.indexOf(';\n')));
	});
});
