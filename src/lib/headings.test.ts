import { describe, expect, test } from 'bun:test';
import { assignHeadingIds, assignHeadingIdsWithTargets, makeHeadingId } from './headings';

describe('makeHeadingId', () => {
	test('mirrors the docutils examples', () => {
		expect(makeHeadingId('Third-party licenses')).toBe('third-party-licenses');
		expect(makeHeadingId('UTF-8')).toBe('utf-8');
		expect(makeHeadingId('a  b')).toBe('a-b');
	});

	test('keeps the ASCII part of a mixed-script title', () => {
		expect(makeHeadingId('EmEditor ヘルプ')).toBe('emeditor');
	});

	test('returns an empty string for a non-ASCII title', () => {
		expect(makeHeadingId('概要')).toBe('');
	});

	test('strips leading digits and hyphens', () => {
		expect(makeHeadingId('7-Zip')).toBe('zip');
	});

	test('folds accents through NFKD', () => {
		expect(makeHeadingId('Café')).toBe('cafe');
	});

	test('applies the docutils translation tables', () => {
		expect(makeHeadingId('Øresund')).toBe('oresund');
		expect(makeHeadingId('Straße')).toBe('strasze');
	});
});

describe('assignHeadingIds', () => {
	test('uses the base ID when it is unique', () => {
		expect(assignHeadingIds(['Title', 'Other'])).toEqual(['title', 'other']);
	});

	test('falls back to id1 for a duplicate', () => {
		expect(assignHeadingIds(['Title', 'Title'])).toEqual(['title', 'id1']);
	});

	test('shares one counter across empty and duplicate headings', () => {
		expect(assignHeadingIds(['', '', 'id2'])).toEqual(['id1', 'id2', 'id3']);
	});

	test('skips a literal id1 when choosing a fallback', () => {
		expect(assignHeadingIds(['id1', ''])).toEqual(['id1', 'id2']);
		expect(assignHeadingIds(['id1', 'Summary', 'Summary'])).toEqual(['id1', 'summary', 'id2']);
	});
});

describe('assignHeadingIdsWithTargets', () => {
	test('assigns a base ID without a target', () => {
		expect(assignHeadingIdsWithTargets([{ text: 'Title', target: null }])).toEqual([
			{ id: 'title', spanId: null, targetId: null },
		]);
	});

	test('uses an equal target and advances the fallback', () => {
		expect(assignHeadingIdsWithTargets([{ text: 'Cell function (beta)', target: 'cell-function-beta' }])).toEqual([
			{ id: 'cell-function-beta', spanId: 'id1', targetId: null },
		]);
	});

	test('keeps a differing target as a span without advancing the fallback', () => {
		expect(
			assignHeadingIdsWithTargets([
				{ text: 'Options', target: 'commandline_options' },
				{ text: '', target: null },
			]),
		).toEqual([
			{ id: 'options', spanId: null, targetId: 'commandline-options' },
			{ id: 'id1', spanId: null, targetId: null },
		]);
	});

	test('uses the target as the ID when the text yields no identifier', () => {
		expect(
			assignHeadingIdsWithTargets([
				{ text: '各オプションの説明', target: 'commandline_options' },
				{ text: '例', target: null },
			]),
		).toEqual([
			{ id: 'commandline-options', spanId: 'id1', targetId: null },
			{ id: 'id2', spanId: null, targetId: null },
		]);
	});
});
