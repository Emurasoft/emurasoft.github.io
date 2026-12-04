import allowlistData from '../data/link-allowlist.json';

let allowlist: ReadonlySet<string> | null = null;

/** The internal links and images that are allowed to point outside the build. */
export const loadAllowlist = (): ReadonlySet<string> => {
	if (allowlist !== null) {
		return allowlist;
	}
	if (!Array.isArray(allowlistData) || !allowlistData.every((item) => typeof item === 'string')) {
		throw new Error('Invalid link allowlist');
	}
	allowlist = new Set(allowlistData);
	return allowlist;
};
