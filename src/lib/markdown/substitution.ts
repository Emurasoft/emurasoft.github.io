import type { SubstitutionLabels } from '../../i18n/substitutions';

/** A `{{name}}` placeholder in Help Markdown. */
export const SUBSTITUTION = /\{\{([A-Za-z0-9_-]+)\}\}/g;

export interface SubstitutionValue {
	/** Text that replaces the placeholder. */
	text: string;
	/** Tooltip title for a label, or null for a plain value such as the version. */
	title: string | null;
}

/** What the placeholders of a page resolve to. A `HelpTransformContext` is one. */
export interface SubstitutionContext {
	page: { sourcePath: string };
	version: string;
	labels: SubstitutionLabels;
}

/** Resolve one placeholder name to the text and tooltip the page shows. */
export const resolveSubstitution = (name: string, context: SubstitutionContext): SubstitutionValue => {
	if (name === 'version') {
		return { text: context.version, title: null };
	}
	if (name === 'pro') {
		return { text: context.labels.pro.label, title: context.labels.pro.title };
	}
	if (name === 'profree') {
		return { text: context.labels.profree.label, title: context.labels.profree.title };
	}
	if (name === 'mac') {
		return { text: context.labels.mac.label, title: context.labels.mac.title };
	}
	if (name === 'win') {
		return { text: context.labels.win.label, title: context.labels.win.title };
	}
	throw new Error(`Unknown substitution "{{${name}}}" in ${context.page.sourcePath}`);
};

/** Replace every placeholder with its text, for plain text such as a page title. */
export const substituteText = (text: string, context: SubstitutionContext): string => {
	return text.replaceAll(SUBSTITUTION, (_match: string, name: string) => resolveSubstitution(name, context).text);
};
