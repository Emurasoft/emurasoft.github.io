import { describe, expect, test } from 'bun:test';
import { isCodeQuery, mergeSections, searchSection } from './search-ranking';

describe('searchSection', () => {
	test('takes the section from the top folder', () => {
		expect(searchSection('macro/document/compare')).toBe('reference');
		expect(searchSection('plugin/macro/editor_compare')).toBe('reference');
		expect(searchSection('history/v26_5')).toBe('archive');
		expect(searchSection('features/grep')).toBe('archive');
		expect(searchSection('cmd/diff/compare_direct')).toBe('guide');
	});

	test('keeps the how-to pages about macros and plug-ins in the guide', () => {
		expect(searchSection('howto/macro/index')).toBe('guide');
		expect(searchSection('howto/plugin/plugin_snippets')).toBe('guide');
		expect(searchSection('index')).toBe('guide');
	});
});

describe('isCodeQuery', () => {
	test('recognizes the names of the macro and plug-in references', () => {
		for (const query of [
			'Editor_Compare',
			'COMPARE_INFO',
			'document.selection',
			'OpenFile',
			'find()',
			'macro OpenFile',
		]) {
			expect(isCodeQuery(query)).toBe(true);
		}
	});

	test('leaves other queries alone', () => {
		for (const query of [
			'compare two files',
			'CSV',
			'EmEditor',
			'macOS shortcut',
			'JavaScript macro',
			'比較',
			'UTF-8',
			'v26.5',
		]) {
			expect(isCodeQuery(query)).toBe(false);
		}
	});
});

describe('mergeSections', () => {
	const guide = [
		{ id: 'g1', score: 5 },
		{ id: 'g2', score: 1 },
	];
	const reference = [
		{ id: 'r1', score: 10 },
		{ id: 'r2', score: 6 },
	];

	const ids = (query: string): string[] => {
		return mergeSections({ guide, reference, archive: [] }, query).map(({ id }) => id);
	};

	test('ranks a user page above a similar reference page', () => {
		expect(ids('compare two files')).toEqual(['g1', 'r1', 'r2', 'g2']);
	});

	test('keeps the plain order for the name of a function', () => {
		expect(ids('Editor_Compare')).toEqual(['r1', 'r2', 'g1', 'g2']);
	});
});
