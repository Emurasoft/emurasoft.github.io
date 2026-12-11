import { describe, expect, test } from 'bun:test';
import { clipboardText } from './code-copy';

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
