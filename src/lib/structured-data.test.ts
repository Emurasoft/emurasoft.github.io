import { describe, expect, test } from 'bun:test';
import type { BreadcrumbTrail } from './nav';
import { breadcrumbListJsonLd, serializeJsonLd } from './structured-data';

const TRAIL: BreadcrumbTrail = {
	parents: [
		{ text: 'Command Reference', href: '/en/cmd/', external: false, docname: 'cmd/index' },
		{ text: 'CSV category', href: '/en/cmd/csv/', external: false, docname: 'cmd/csv/index' },
	],
	current: 'Align Center command',
};

describe('breadcrumbListJsonLd', () => {
	test('numbers every crumb from the top of the trail', () => {
		expect(breadcrumbListJsonLd(TRAIL, 'https://help.emeditor.com/en/cmd/csv/align_center')).toEqual({
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{
					'@type': 'ListItem',
					position: 1,
					name: 'Command Reference',
					item: 'https://help.emeditor.com/en/cmd/',
				},
				{
					'@type': 'ListItem',
					position: 2,
					name: 'CSV category',
					item: 'https://help.emeditor.com/en/cmd/csv/',
				},
				{
					'@type': 'ListItem',
					position: 3,
					name: 'Align Center command',
					item: 'https://help.emeditor.com/en/cmd/csv/align_center',
				},
			],
		});
	});

	test('uses the canonical URL passed for the current page', () => {
		const schema = breadcrumbListJsonLd(TRAIL, 'https://help.emeditor.com/en/cmd/csv/align_center');
		expect(schema.itemListElement.at(-1)?.item).toBe('https://help.emeditor.com/en/cmd/csv/align_center');
	});
});

describe('serializeJsonLd', () => {
	test('escapes the characters that can break out of the script element', () => {
		const separator = String.fromCharCode(0x2028);
		const paragraphSeparator = String.fromCharCode(0x2029);
		const value = { name: `A < B & C > D${separator}E${paragraphSeparator}F` };
		const serialized = serializeJsonLd(value);
		expect(serialized).not.toContain('<');
		expect(serialized).not.toContain('>');
		expect(serialized).not.toContain('&');
		expect(serialized).not.toContain(separator);
		expect(serialized).not.toContain(paragraphSeparator);
		expect(JSON.parse(serialized)).toEqual(value);
	});

	test('keeps non-ASCII titles readable', () => {
		const value = { name: 'コマンド' };
		expect(serializeJsonLd(value)).toContain('コマンド');
		expect(JSON.parse(serializeJsonLd(value))).toEqual(value);
	});
});
