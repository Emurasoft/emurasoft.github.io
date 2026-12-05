import { describe, expect, test } from 'bun:test';
import { findInlineDestination } from './destination';

const destinationOf = (source: string): string => {
	const closeBracket = source.indexOf(']');
	const target = findInlineDestination(source, closeBracket);
	if (target === null) {
		return '';
	}
	return source.slice(target.start, target.end);
};

describe('findInlineDestination', () => {
	test('reads a plain destination', () => {
		expect(destinationOf('[text](cmd/file_save)')).toBe('cmd/file_save');
	});

	test('reads an angle-bracketed destination with spaces', () => {
		expect(destinationOf('[text](<my page>)')).toBe('my page');
	});

	test('skips a title', () => {
		expect(destinationOf('[text](cmd/file_save "Save")')).toBe('cmd/file_save');
		expect(destinationOf("[text](cmd/file_save 'Save')")).toBe('cmd/file_save');
		expect(destinationOf('[text](cmd/file_save (Save))')).toBe('cmd/file_save');
	});

	test('returns null when the parentheses do not close', () => {
		expect(findInlineDestination('[text](cmd/file_save', 5)).toBeNull();
		expect(findInlineDestination('[text]', 5)).toBeNull();
	});
});
