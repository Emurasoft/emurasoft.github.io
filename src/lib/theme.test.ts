import { describe, expect, test } from 'bun:test';
import { isThemeMode } from './theme';

describe('isThemeMode', () => {
	test('accepts the three modes', () => {
		expect(isThemeMode('light')).toBe(true);
		expect(isThemeMode('dark')).toBe(true);
		expect(isThemeMode('darkest')).toBe(true);
	});

	test('rejects other values', () => {
		expect(isThemeMode(null)).toBe(false);
		expect(isThemeMode(undefined)).toBe(false);
		expect(isThemeMode('')).toBe(false);
		expect(isThemeMode('sepia')).toBe(false);
		expect(isThemeMode('Light')).toBe(false);
	});
});
