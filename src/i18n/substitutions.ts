import { readFileSync } from 'node:fs';
import type { Lang } from '../lib/langs';

export interface Substitutions {
	version: string;
	pro: string;
	profree: string;
}

export interface VersionOptions {
	release?: boolean;
}

export interface SubstitutionOptions {
	version?: string;
	release?: boolean;
}

interface Tooltips {
	pro: string;
	profree: string;
}

const DEFAULT_VERSION = 'dev';

const TOOLTIPS: Record<Lang, Tooltips> = {
	en: {
		pro: 'EmEditor Professional only',
		profree: 'EmEditor Professional and EmEditor Free',
	},
	ja: {
		pro: 'EmEditor Professional のみ',
		profree: 'EmEditor Professional と EmEditor Free',
	},
	ko: {
		pro: 'EmEditor Professional 전용',
		profree: 'EmEditor Professional 및 EmEditor Free',
	},
	'zh-cn': {
		pro: '仅限 EmEditor 专业版',
		profree: 'EmEditor 专业版和 EmEditor 免费版',
	},
	'zh-tw': {
		pro: '僅限 EmEditor 專業版',
		profree: 'EmEditor 專業版和 EmEditor 免費版',
	},
};

export function readVersion(path = 'version', options: VersionOptions = {}): string {
	let contents: string;
	try {
		contents = readFileSync(path, 'utf8');
	} catch {
		return missingVersion(path, options);
	}
	const version = contents.replace(/^﻿/, '').trim();
	if (version.length === 0) {
		return missingVersion(path, options);
	}
	return version;
}

export function getSubstitutions(lang: Lang, options: SubstitutionOptions = {}): Substitutions {
	const version = options.version ?? readVersion('version', { release: options.release });
	const tooltips = TOOLTIPS[lang];
	return {
		version,
		pro: wrapper(tooltips.pro, '[P]'),
		profree: wrapper(tooltips.profree, '[PF]'),
	};
}

function missingVersion(path: string, options: VersionOptions): string {
	if (options.release === true) {
		throw new Error(`Missing required version file: ${path}`);
	}
	return DEFAULT_VERSION;
}

function wrapper(title: string, label: string): string {
	return `<sup title="${title}" style="cursor: help;">${label}</sup>`;
}
