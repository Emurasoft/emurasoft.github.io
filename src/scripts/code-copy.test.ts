import { describe, expect, test } from 'bun:test';
import { clipboardText, countCodeLines } from './code-copy';

describe('clipboardText', () => {
	test('removes one trailing newline', () => {
		expect(clipboardText('const a = 1;\nconst b = 2;\n')).toBe('const a = 1;\nconst b = 2;');
	});

	test('keeps interior newlines', () => {
		expect(clipboardText('a\nb')).toBe('a\nb');
	});

	test('turns a lone newline into an empty string', () => {
		expect(clipboardText('\n')).toBe('');
	});

	test('leaves text without a trailing newline unchanged', () => {
		expect(clipboardText('a')).toBe('a');
	});
});

describe('countCodeLines', () => {
	test('counts no lines in an empty block', () => {
		expect(countCodeLines('')).toBe(0);
	});

	test('counts a single line', () => {
		expect(countCodeLines('a')).toBe(1);
	});

	test('counts two lines', () => {
		expect(countCodeLines('a\nb')).toBe(2);
	});

	test('counts a blank line between two lines', () => {
		expect(countCodeLines('a\n\nb')).toBe(3);
	});
});
