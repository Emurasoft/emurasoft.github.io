import { readFileSync } from 'node:fs';
import type { Lang } from '../lib/langs';
import { readByLang } from './read';

interface VersionOptions {
	release?: boolean;
}

interface SubstitutionLabel {
	title: string;
	label: string;
}

export interface SubstitutionLabels {
	pro: SubstitutionLabel;
	profree: SubstitutionLabel;
	mac: SubstitutionLabel;
	win: SubstitutionLabel;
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
		mac: { title: tooltips.mac, label: '[M]' },
		win: { title: tooltips.win, label: '[W]' },
	};
};

const missingVersion = (path: string, options: VersionOptions): string => {
	if (options.release === true) {
		throw new Error(`Missing required version file: ${path}`);
	}
	return DEFAULT_VERSION;
};
