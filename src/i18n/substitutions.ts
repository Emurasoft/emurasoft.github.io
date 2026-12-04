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

export interface SubstitutionLabel {
	title: string;
	label: string;
}

export interface SubstitutionLabels {
	pro: SubstitutionLabel;
	profree: SubstitutionLabel;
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

export const readVersion = (path = 'version', options: VersionOptions = {}): string => {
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
};

export const getSubstitutionLabels = (lang: Lang): SubstitutionLabels => {
	const tooltips = TOOLTIPS[lang];
	return {
		pro: { title: tooltips.pro, label: '[P]' },
		profree: { title: tooltips.profree, label: '[PF]' },
	};
};

export const getSubstitutions = (lang: Lang, options: SubstitutionOptions = {}): Substitutions => {
	const version = options.version ?? readVersion('version', { release: options.release });
	const labels = getSubstitutionLabels(lang);
	return {
		version,
		pro: wrapper(labels.pro),
		profree: wrapper(labels.profree),
	};
};

const missingVersion = (path: string, options: VersionOptions): string => {
	if (options.release === true) {
		throw new Error(`Missing required version file: ${path}`);
	}
	return DEFAULT_VERSION;
};

const wrapper = (label: SubstitutionLabel): string => {
	return `<sup title="${label.title}" class="cursor-help">${label.label}</sup>`;
};
