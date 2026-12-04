import { readFileSync } from 'node:fs';
import type { Lang } from '../lib/langs';
import { readByLang } from './read';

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

const DEFAULT_VERSION = 'dev';

const TOOLTIPS = readByLang((messages) => messages.substitution);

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
