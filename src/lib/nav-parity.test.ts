import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { buildContentIndex, type ContentIndexSource } from './content-index';
import { LANGS, type Lang } from './langs';
import { breadcrumbTrail, buildNav, previousNext, sidebarState, showsPrevNext, type Nav } from './nav';
import type { ParsedToctrees } from './toctree';
import { parseToctrees } from './toctree';

const REPO_ROOT = resolve(import.meta.dir, '../..');
const BASELINE_ROOT = join(REPO_ROOT, 'tests/fixtures/baseline');
const CONTENT_ROOT = join(REPO_ROOT, 'src/content/help');
const PARITY_TIMEOUT_MS = 180_000;
const MAX_REPORTED = 20;

interface BaselineNavEntry {
	text: string;
	href: string;
	external: boolean;
}

interface BaselineNav {
	topLevel: BaselineNavEntry[];
	sections: Record<string, BaselineNavEntry[]>;
}

interface BaselineSidebar {
	section: string | null;
	current: string | null;
}

interface BaselineBreadcrumbs {
	parents: { text: string; href: string }[];
	current: string;
}

interface BaselinePrevNext {
	prev: { href: string; title: string } | null;
	next: { href: string; title: string } | null;
}

interface BaselinePage {
	docname: string;
	sourcePath: string;
	orphan: boolean;
	sidebar: BaselineSidebar | null;
	breadcrumbs: BaselineBreadcrumbs | null;
	prevNext: BaselinePrevNext | null;
}

interface LoadedLanguage {
	nav: Nav;
	index: ReturnType<typeof buildContentIndex>;
	records: BaselinePage[];
}

describe('baseline parity', () => {
	for (const lang of LANGS) {
		test(
			`navigation matches the Sphinx baseline for ${lang}`,
			() => {
				const loaded = loadLanguage(lang);
				const mismatches = [
					...compareTopLevel(lang, loaded),
					...compareSections(lang, loaded),
					...comparePages(lang, loaded),
				];
				expect(mismatches.slice(0, MAX_REPORTED)).toEqual([]);
				expect(mismatches).toHaveLength(0);
			},
			PARITY_TIMEOUT_MS,
		);
	}
});

const loadLanguage = (lang: Lang): LoadedLanguage => {
	const records = readPages(lang);
	const sources: ContentIndexSource[] = [];
	const pages = new Map<string, ParsedToctrees>();
	for (const record of records) {
		const markdown = readFileSync(join(CONTENT_ROOT, record.sourcePath), 'utf8');
		sources.push({ id: record.sourcePath.replace(/\.md$/, ''), markdown, orphan: record.orphan });
		pages.set(record.docname, parseToctrees(markdown, record.sourcePath));
	}
	const index = buildContentIndex(lang, sources);
	const nav = buildNav(lang, index, pages);
	return { nav, index, records };
};

const readPages = (lang: Lang): BaselinePage[] => {
	const text = readFileSync(join(BASELINE_ROOT, 'pages', `${lang}.jsonl`), 'utf8');
	return text
		.trim()
		.split('\n')
		.map((line) => JSON.parse(line) as BaselinePage);
};

const readNav = (lang: Lang): BaselineNav => {
	return JSON.parse(readFileSync(join(BASELINE_ROOT, 'nav', `${lang}.json`), 'utf8')) as BaselineNav;
};

const compareTopLevel = (lang: Lang, loaded: LoadedLanguage): string[] => {
	const baseline = readNav(lang).topLevel;
	return compareEntries(`${lang} topLevel`, baseline, loaded.nav.topLevel);
};

const compareEntries = (
	scope: string,
	baseline: BaselineNavEntry[],
	actual: { text: string; href: string; external: boolean }[],
): string[] => {
	if (baseline.length !== actual.length) {
		return [`${scope}: expected ${baseline.length} entries, got ${actual.length}`];
	}
	const mismatches: string[] = [];
	for (let index = 0; index < baseline.length; index++) {
		const expected = baseline[index];
		const node = actual[index];
		if (expected.text !== node.text || expected.href !== node.href || expected.external !== node.external) {
			mismatches.push(
				`${scope}[${index}]: expected ${JSON.stringify(expected)}, got ${JSON.stringify({
					text: node.text,
					href: node.href,
					external: node.external,
				})}`,
			);
		}
	}
	return mismatches;
};

const compareSections = (lang: Lang, loaded: LoadedLanguage): string[] => {
	const baseline = readNav(lang).sections;
	const expectedKeys = Object.keys(baseline).toSorted();
	const actualKeys = Object.keys(loaded.nav.sections).toSorted();
	const mismatches: string[] = [];
	if (expectedKeys.join('\n') !== actualKeys.join('\n')) {
		mismatches.push(`${lang} sections: expected ${expectedKeys.join(', ')}, got ${actualKeys.join(', ')}`);
	}
	for (const key of expectedKeys) {
		if (!Object.hasOwn(loaded.nav.sections, key)) {
			continue;
		}
		mismatches.push(...compareEntries(`${lang} ${key}`, baseline[key], loaded.nav.sections[key]));
	}
	return mismatches;
};

const comparePages = (lang: Lang, loaded: LoadedLanguage): string[] => {
	const mismatches: string[] = [];
	for (const record of loaded.records) {
		const sidebar = sidebarState(loaded.nav, record.docname);
		const actualSidebar = { section: sidebar.section?.href ?? null, current: sidebar.current?.href ?? null };
		if (!sameSidebar(record.sidebar, actualSidebar)) {
			mismatches.push(
				`${lang} ${record.docname} sidebar: expected ${JSON.stringify(record.sidebar)}, got ${JSON.stringify(actualSidebar)}`,
			);
		}
		const breadcrumbs = breadcrumbTrail(loaded.nav, loaded.index, record.docname);
		const actualTrail = toTrail(breadcrumbs);
		if (JSON.stringify(record.breadcrumbs) !== JSON.stringify(actualTrail)) {
			mismatches.push(
				`${lang} ${record.docname} breadcrumbs: expected ${JSON.stringify(record.breadcrumbs)}, got ${JSON.stringify(actualTrail)}`,
			);
		}
		const links = previousNext(loaded.nav, loaded.index, record.docname);
		const actualLinks = toPrevNext(links);
		if (!samePrevNext(record.prevNext, actualLinks)) {
			mismatches.push(
				`${lang} ${record.docname} prevNext: expected ${JSON.stringify(record.prevNext)}, got ${JSON.stringify(actualLinks)}`,
			);
		}
		if (record.prevNext !== null && !showsPrevNext(record.docname)) {
			mismatches.push(`${lang} ${record.docname}: showsPrevNext is false for a page with links`);
		}
	}
	return mismatches;
};

const samePrevNext = (expected: BaselinePrevNext | null, actual: BaselinePrevNext | null): boolean => {
	if (expected === null || actual === null) {
		return expected === actual;
	}
	return sameLink(expected.prev, actual.prev) && sameLink(expected.next, actual.next);
};

const sameLink = (
	expected: { href: string; title: string } | null,
	actual: { href: string; title: string } | null,
): boolean => {
	if (expected === null || actual === null) {
		return expected === actual;
	}
	return expected.href === actual.href && expected.title === actual.title;
};

const sameSidebar = (expected: BaselineSidebar | null, actual: BaselineSidebar): boolean => {
	if (expected === null) {
		return actual.section === null && actual.current === null;
	}
	return expected.section === actual.section && expected.current === actual.current;
};

const toTrail = (
	trail: { parents: { text: string; href: string }[]; current: string } | null,
): BaselineBreadcrumbs | null => {
	if (trail === null) {
		return null;
	}
	return {
		parents: trail.parents.map((node) => ({ text: node.text, href: node.href })),
		current: trail.current,
	};
};

const toPrevNext = (
	links: { prev: { text: string; href: string } | null; next: { text: string; href: string } | null } | null,
): BaselinePrevNext | null => {
	if (links === null) {
		return null;
	}
	let prev: { href: string; title: string } | null = null;
	if (links.prev !== null) {
		prev = { href: links.prev.href, title: links.prev.text };
	}
	let next: { href: string; title: string } | null = null;
	if (links.next !== null) {
		next = { href: links.next.href, title: links.next.text };
	}
	return { prev, next };
};
