import type { HelpTransformContext } from './context';

/** A `{{name}}` placeholder in Help Markdown. */
export const SUBSTITUTION = /\{\{([A-Za-z0-9_-]+)\}\}/g;

export interface SubstitutionValue {
	/** Text that replaces the placeholder. */
	text: string;
	/** Tooltip title for a label, or null for a plain value such as the version. */
	title: string | null;
}

/** Resolve one placeholder name to the text and tooltip the page shows. */
export const resolveSubstitution = (name: string, context: HelpTransformContext): SubstitutionValue => {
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
