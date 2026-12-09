import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describeError } from '../lib/errors';
import { LANGS, type Lang } from '../lib/langs';

/** Every leaf path that each `src/i18n/<lang>.toml` file must define. */
const EXPECTED_PATHS = [
	'html.lang',
	'html.og_locale',
	'site.title_suffix',
	'book.contents',
	'code.copy',
	'code.copied',
	'language.name',
	'theme.toggle',
	'theme.modes.light',
	'theme.modes.dark',
	'theme.modes.darkest',
	'nav.previous',
	'nav.next',
	'nav.breadcrumb',
	'nav.page_contents',
	'nav.home',
	'nav.main',
	'nav.show_sidebar',
	'nav.hide_sidebar',
	'nav.show_page_contents',
	'nav.hide_page_contents',
	'nav.skip_to_content',
	'nav.topic_nav',
	'not_found.title',
	'not_found.home_link',
	'search.placeholder',
	'search.label',
	'search.button',
	'search.page_title',
	'search.index_title',
	'search.page_placeholder',
	'search.unavailable',
	'search.load_more',
	'search.status.loading',
	'search.status.no_results',
	'search.status.results',
	'search.status.truncated',
	'substitution.pro',
	'substitution.profree',
	'substitution.mac',
	'substitution.win',
	'footer.copyright',
] as const;

/** The leaf paths that `src/i18n/shared.toml` must define. */
const SHARED_PATHS = ['shared.title_separator', 'root.title', 'root.continue'] as const;

const PLACEHOLDER_PATTERN = /\{([a-z_][a-z0-9_]*)\}/g;

const isRecord = (value: unknown): value is Record<string, unknown> => {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
};

/** Flatten tables into dotted paths; arrays and scalars are leaves. */
const flatten = (value: unknown, prefix: string, into: Map<string, unknown>): void => {
	if (isRecord(value)) {
		for (const [key, child] of Object.entries(value)) {
			let path = key;
			if (prefix !== '') {
				path = `${prefix}.${key}`;
			}
			flatten(child, path, into);
		}
		return;
	}
	into.set(prefix, value);
};

const readToml = (directory: string, file: string): Map<string, unknown> => {
	const source = readFileSync(join(directory, file), 'utf8').replace(/^﻿/, '');
	const leaves = new Map<string, unknown>();
	flatten(Bun.TOML.parse(source), '', leaves);
	return leaves;
};

const placeholderTokens = (value: string): Set<string> => {
	const tokens = new Set<string>();
	for (const match of value.matchAll(PLACEHOLDER_PATTERN)) {
		tokens.add(match[1]);
	}
	return tokens;
};

const formatTokens = (tokens: Set<string>): string => {
	if (tokens.size === 0) {
		return 'none';
	}
	return [...tokens].toSorted().join(', ');
};

const sameTokens = (left: Set<string>, right: Set<string>): boolean => {
	if (left.size !== right.size) {
		return false;
	}
	for (const token of left) {
		if (!right.has(token)) {
			return false;
		}
	}
	return true;
};

const comparePaths = (file: string, actual: Map<string, unknown>, expectedPaths: readonly string[]): string[] => {
	const errors: string[] = [];
	const expected = new Set<string>(expectedPaths);
	for (const path of expected) {
		if (!actual.has(path)) {
			errors.push(`${file}: missing "${path}"`);
		}
	}
	for (const path of actual.keys()) {
		if (!expected.has(path)) {
			errors.push(`${file}: unexpected "${path}"`);
		}
	}
	return errors;
};

const checkLeaves = (file: string, leaves: Map<string, unknown>): string[] => {
	const errors: string[] = [];
	for (const [path, value] of leaves) {
		if (typeof value !== 'string') {
			errors.push(`${file}: "${path}" must be a string`);
		}
	}
	return errors;
};

const checkPlaceholders = (catalogs: Map<Lang, Map<string, unknown>>): string[] => {
	const english = catalogs.get('en');
	if (english === undefined) {
		return [];
	}
	const errors: string[] = [];
	for (const path of EXPECTED_PATHS) {
		const expectedValue = english.get(path);
		if (typeof expectedValue !== 'string') {
			continue;
		}
		const expected = placeholderTokens(expectedValue);
		for (const [lang, leaves] of catalogs) {
			const value = leaves.get(path);
			if (typeof value !== 'string') {
				continue;
			}
			const actual = placeholderTokens(value);
			if (!sameTokens(actual, expected)) {
				errors.push(
					`${lang}.toml: placeholders for "${path}" are {${formatTokens(actual)}}, expected {${formatTokens(expected)}}`,
				);
			}
		}
	}
	return errors;
};

const validateShared = (directory: string): string[] => {
	const file = 'shared.toml';
	let leaves: Map<string, unknown>;
	try {
		leaves = readToml(directory, file);
	} catch (error) {
		return [`${file}: ${describeError(error)}`];
	}
	const errors = comparePaths(file, leaves, SHARED_PATHS);
	for (const path of SHARED_PATHS) {
		const value = leaves.get(path);
		if (value !== undefined && (typeof value !== 'string' || value === '')) {
			errors.push(`${file}: "${path}" must be a non-empty string`);
		}
	}
	return errors;
};

/**
 * Check that every language catalog defines the same keys with string leaves,
 * matching placeholders, and a shared file with the expected values.
 * Returns human-readable errors; an empty array means the catalogs are valid.
 */
export const validateI18n = (directory: string = import.meta.dir): string[] => {
	const errors: string[] = [];
	const catalogs = new Map<Lang, Map<string, unknown>>();
	for (const lang of LANGS) {
		const file = `${lang}.toml`;
		let leaves: Map<string, unknown>;
		try {
			leaves = readToml(directory, file);
		} catch (error) {
			errors.push(`${file}: ${describeError(error)}`);
			continue;
		}
		catalogs.set(lang, leaves);
		errors.push(...comparePaths(file, leaves, EXPECTED_PATHS));
		errors.push(...checkLeaves(file, leaves));
	}
	errors.push(...checkPlaceholders(catalogs));
	errors.push(...validateShared(directory));
	return errors;
};

/** Throw with every validation error when the catalogs are inconsistent. */
export const assertValidI18n = (directory?: string): void => {
	const errors = validateI18n(directory);
	if (errors.length > 0) {
		throw new Error(errors.join('\n'));
	}
};
