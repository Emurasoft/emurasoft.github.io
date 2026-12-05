import { describe, expect, test } from 'bun:test';
import { copyrightText } from './footer';

describe('copyrightText', () => {
	test('uses the UTC year', () => {
		expect(copyrightText('en', new Date('2027-01-01T00:00:00Z'))).toBe('© Copyright 2027 Emurasoft.');
	});
});
