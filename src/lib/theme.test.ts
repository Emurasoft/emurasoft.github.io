import { describe, expect, test } from 'bun:test';
import { isThemeMode, nextThemeMode } from './theme';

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

describe('nextThemeMode', () => {
	test('cycles light, dark, darkest, and back to light', () => {
		expect(nextThemeMode('light')).toBe('dark');
		expect(nextThemeMode('dark')).toBe('darkest');
		expect(nextThemeMode('darkest')).toBe('light');
	});
});
