import { describe, expect, test } from 'bun:test';
import { preferredRepresentation } from './accept-markdown';

describe('preferredRepresentation', () => {
	test('keeps HTML when the header names neither type', () => {
		expect(preferredRepresentation(null)).toBe('html');
		expect(preferredRepresentation('')).toBe('html');
		expect(preferredRepresentation('text/html')).toBe('html');
		expect(preferredRepresentation('*/*')).toBe('html');
		expect(preferredRepresentation('text/*')).toBe('html');
	});

	test('chooses Markdown when the client asks for it', () => {
		expect(preferredRepresentation('text/markdown')).toBe('markdown');
		expect(preferredRepresentation('TEXT/MARKDOWN')).toBe('markdown');
	});

	test('breaks an equal-quality tie by the header order', () => {
		expect(preferredRepresentation('text/markdown, text/html')).toBe('markdown');
		expect(preferredRepresentation('text/html, text/markdown')).toBe('html');
	});

	test('breaks an equal-quality tie by the matching range specificity', () => {
		expect(preferredRepresentation('*/*, text/markdown')).toBe('markdown');
		expect(preferredRepresentation('*/*, text/html')).toBe('html');
		expect(preferredRepresentation('text/*, text/markdown')).toBe('markdown');
		expect(preferredRepresentation('text/*, text/html')).toBe('html');
		expect(preferredRepresentation('*/*;q=0.9, text/markdown;q=0.9')).toBe('markdown');
		expect(preferredRepresentation('text/*;q=0.9, text/markdown;q=0.9')).toBe('markdown');
		expect(preferredRepresentation('text/markdown, */*;q=1')).toBe('markdown');
		expect(preferredRepresentation('text/html, */*;q=1')).toBe('html');
	});

	test('keeps quality ahead of specificity', () => {
		expect(preferredRepresentation('text/markdown;q=0.9, */*')).toBe('html');
		expect(preferredRepresentation('text/html;q=0.9, */*')).toBe('markdown');
	});

	test('chooses the higher quality', () => {
		expect(preferredRepresentation('text/markdown;q=0.9, text/html;q=0.8')).toBe('markdown');
		expect(preferredRepresentation('text/html;q=0.8, text/markdown;q=0.9')).toBe('markdown');
		expect(preferredRepresentation('text/markdown;q=0.4, text/html;q=0.8')).toBe('html');
	});

	test('honors a refusal on the more specific range', () => {
		expect(preferredRepresentation('text/markdown;q=0, */*')).toBe('html');
		expect(preferredRepresentation('text/html;q=0, text/markdown')).toBe('markdown');
		expect(preferredRepresentation('text/html;q=0, */*')).toBe('markdown');
	});

	test('treats a malformed or out-of-range quality as the default', () => {
		expect(preferredRepresentation('text/markdown;q=abc')).toBe('markdown');
		expect(preferredRepresentation('text/markdown;q=2')).toBe('markdown');
		expect(preferredRepresentation('text/markdown;q=-1')).toBe('html');
	});

	test('reads a wildcard with a lower specificity than an exact range', () => {
		expect(preferredRepresentation('text/*;q=0.5, text/markdown;q=0.9')).toBe('markdown');
		expect(preferredRepresentation('text/*;q=0.9, text/markdown;q=0.5')).toBe('html');
		expect(preferredRepresentation('text/*;q=0, text/markdown')).toBe('markdown');
	});

	test('falls back to HTML instead of answering 406', () => {
		expect(preferredRepresentation('application/json')).toBe('html');
		expect(preferredRepresentation('text/html;q=0, text/markdown;q=0')).toBe('html');
	});
});
