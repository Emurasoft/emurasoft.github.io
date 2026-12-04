import { describe, expect, test } from 'bun:test';
import { assignHeadingIds, makeHeadingId } from './headings';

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
	test('assigns a generated ID without an explicit one', () => {
		expect(assignHeadingIds([{ text: 'Title', explicitId: null }])).toEqual(['title']);
	});

	test('uses a written ID verbatim instead of the generated one', () => {
		expect(assignHeadingIds([{ text: 'Cell function (beta)', explicitId: 'cell-function-beta' }])).toEqual([
			'cell-function-beta',
		]);
	});

	test('reserves a written ID name for later headings', () => {
		expect(
			assignHeadingIds([
				{ text: 'Options', explicitId: 'commandline-options' },
				{ text: 'commandline-options', explicitId: null },
			]),
		).toEqual(['commandline-options', 'id1']);
	});

	test('falls back for a duplicate written ID', () => {
		expect(
			assignHeadingIds([
				{ text: 'First', explicitId: 'first' },
				{ text: 'Second', explicitId: 'first' },
			]),
		).toEqual(['first', 'second']);
	});

	test('keeps a written ID for a non-ASCII heading', () => {
		expect(assignHeadingIds([{ text: '制限事項', explicitId: 'fast-view-limitations' }])).toEqual([
			'fast-view-limitations',
		]);
	});

	test('advances the fallback for an empty heading', () => {
		expect(
			assignHeadingIds([
				{ text: '', explicitId: null },
				{ text: 'Same', explicitId: null },
				{ text: 'Same', explicitId: null },
			]),
		).toEqual(['id1', 'same', 'id2']);
	});
});
