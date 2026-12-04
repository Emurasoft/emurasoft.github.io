import { describe, expect, test } from 'bun:test';
import { isThemeMode, nextThemeMode, resolveThemeMode, themeBootstrapScript } from './theme';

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

describe('resolveThemeMode', () => {
	test('uses a valid stored mode regardless of the system preference', () => {
		expect(resolveThemeMode('darkest', false)).toBe('darkest');
		expect(resolveThemeMode('light', true)).toBe('light');
	});

	test('follows the system preference when nothing is stored', () => {
		expect(resolveThemeMode(null, true)).toBe('dark');
		expect(resolveThemeMode(null, false)).toBe('light');
	});

	test('treats an invalid stored value as absent', () => {
		expect(resolveThemeMode('sepia', true)).toBe('dark');
		expect(resolveThemeMode('sepia', false)).toBe('light');
	});
});

describe('themeBootstrapScript', () => {
	test('reads the storage key and validates against the mode list', () => {
		const script = themeBootstrapScript('piccoloThemeMode', ['light', 'dark', 'darkest']);
		expect(script).toContain('localStorage.getItem("piccoloThemeMode")');
		expect(script).toContain('["light","dark","darkest"]');
	});

	test('falls back to the system preference and sets the document mode', () => {
		const script = themeBootstrapScript('piccoloThemeMode', ['light', 'dark', 'darkest']);
		expect(script).toContain('(prefers-color-scheme: dark)');
		expect(script).toContain('document.documentElement.dataset.mode=m');
	});

	test('is minified to a single line', () => {
		const script = themeBootstrapScript('piccoloThemeMode', ['light', 'dark', 'darkest']);
		expect(script).not.toContain('\n');
	});
});
