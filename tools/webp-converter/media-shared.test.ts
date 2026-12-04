import { describe, expect, test } from 'bun:test';
import { formatBytes } from './media-shared';

describe('formatBytes', () => {
	test('renders binary units', () => {
		expect(formatBytes(0)).toBe('0 B');
		expect(formatBytes(1023)).toBe('1023 B');
		expect(formatBytes(1024)).toBe('1.0 KB');
		expect(formatBytes(1536)).toBe('1.5 KB');
		expect(formatBytes(1024 * 1024)).toBe('1.0 MB');
		expect(formatBytes(5 * 1024 * 1024 * 1024)).toBe('5.0 GB');
	});
});
