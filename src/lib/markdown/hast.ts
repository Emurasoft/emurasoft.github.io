/** Normalize a hast `className` property into a list of class names. */
export const classNames = (value: unknown): string[] => {
	if (Array.isArray(value)) {
		return value.filter((item): item is string => typeof item === 'string');
	}
	if (typeof value === 'string') {
		return value.split(/\s+/);
	}
	return [];
};

/** Escape the characters that would otherwise break out of HTML text or an attribute. */
export const escapeHtml = (value: string): string => {
	return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
};
