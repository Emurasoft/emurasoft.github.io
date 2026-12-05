// Entity tags for page responses. A page has no ETag of its own, so the Worker
// derives a strong tag from the body and answers a matching `If-None-Match`
// with 304, letting a browser or cache revalidate without downloading the page
// again. The comparison is the weak one from RFC 9110: Cloudflare rewrites a
// strong tag as weak when it compresses the response.

/** The strong entity tag for a body: a quoted SHA-256 hex digest. */
export const entityTagFor = async (body: ArrayBuffer): Promise<string> => {
	const digest = await crypto.subtle.digest('SHA-256', body);
	const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
	return `"${hex}"`;
};

/**
 * The quoted value of one entity tag, with a weak `W/` prefix removed, or null
 * when the entry is not a quoted tag. `*` is left for the caller.
 */
const opaqueTag = (value: string): string | null => {
	const trimmed = value.trim();
	const tag = trimmed.startsWith('W/') ? trimmed.slice(2) : trimmed;
	if (tag.length < 2 || !tag.startsWith('"') || !tag.endsWith('"')) {
		return null;
	}
	return tag;
};

/**
 * Whether an `If-None-Match` header matches a tag under weak comparison. A
 * missing header does not match; `*` matches any current representation; the
 * entries are comma separated, and a malformed entry is ignored.
 */
export const matchesIfNoneMatch = (header: string | null, etag: string): boolean => {
	if (header === null || header.trim() === '') {
		return false;
	}
	const current = opaqueTag(etag);
	if (current === null) {
		return false;
	}
	for (const entry of header.split(',')) {
		if (entry.trim() === '*') {
			return true;
		}
		if (opaqueTag(entry) === current) {
			return true;
		}
	}
	return false;
};
