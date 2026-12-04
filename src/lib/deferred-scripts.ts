/**
 * The layout's two scripts are parser-inserted and already deferred, but the
 * browser still fetches them while the render-blocking stylesheet is in flight,
 * which delays the first paint. A build step moves their tags into a template
 * and leaves the loader below in their place, so neither file is requested
 * until the document has been parsed.
 *
 * `scripts/lib/offline.ts` rewrites `script[src]` URLs inside template content
 * and turns the module tag into a classic script, so the same markup also works
 * from `file://` in the Local Help archive.
 */
export const DEFERRED_SCRIPTS_TEMPLATE_ID = 'help-deferred-scripts';

/** An empty (external) script tag and where it sits in the document. */
interface FoundScript {
	start: number;
	end: number;
	tag: string;
}

export interface DeferLayoutScriptsResult {
	html: string;
	applied: boolean;
}

/** Scripts with content between the tags can never match, so inline ones stay. */
const EMPTY_SCRIPT = /<script\b[^>]*>\s*<\/script>/gi;

/**
 * Runs after DOMContentLoaded, clones the sidebar script, and then the help
 * module once the sidebar payload has loaded. A failed sidebar request still
 * loads the help module, so the controls keep working without the branch.
 */
const LOADER = `<script>(function () {
	var template = document.getElementById("${DEFERRED_SCRIPTS_TEMPLATE_ID}");
	if (!template || !template.content) {
		return;
	}
	var scripts = template.content.querySelectorAll("script");
	if (scripts.length !== 2) {
		return;
	}
	function loadMain() {
		document.head.appendChild(document.importNode(scripts[1], true));
	}
	function start() {
		var nav = document.importNode(scripts[0], true);
		nav.onload = loadMain;
		nav.onerror = loadMain;
		document.head.appendChild(nav);
	}
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", start, { once: true });
	} else {
		start();
	}
})();</script>`;

const attributeValue = (tag: string, name: string): string | null => {
	const pattern = new RegExp(`\\b${name}\\s*=\\s*("[^"]*"|'[^']*'|[^\\s>]+)`, 'i');
	const match = pattern.exec(tag);
	if (match === null) {
		return null;
	}
	const raw = match[1];
	if (raw.startsWith('"') || raw.startsWith("'")) {
		return raw.slice(1, -1);
	}
	return raw;
};

const baseName = (path: string): string => {
	return path.slice(path.lastIndexOf('/') + 1);
};

const findEmptyScripts = (html: string): FoundScript[] => {
	const found: FoundScript[] = [];
	for (const match of html.matchAll(EMPTY_SCRIPT)) {
		found.push({ start: match.index, end: match.index + match[0].length, tag: match[0] });
	}
	return found;
};

/**
 * Move the sidebar script and the help module into an inert template and leave
 * the loader where the module used to be. A page with neither script (the root
 * redirect page) is returned untouched; finding only one of the pair means the
 * layout changed in a way this step no longer understands, so it throws.
 */
export const deferLayoutScripts = (html: string): DeferLayoutScriptsResult => {
	if (html.includes(DEFERRED_SCRIPTS_TEMPLATE_ID)) {
		return { html, applied: false };
	}
	let sidebar: FoundScript | null = null;
	let main: FoundScript | null = null;
	for (const candidate of findEmptyScripts(html)) {
		const src = attributeValue(candidate.tag, 'src');
		if (src === null) {
			continue;
		}
		const name = baseName(src);
		if (sidebar === null && attributeValue(candidate.tag, 'type') === null && name.startsWith('sidebar-nav-')) {
			sidebar = candidate;
			continue;
		}
		if (main === null && attributeValue(candidate.tag, 'type') === 'module' && name.startsWith('HelpLayout.astro')) {
			main = candidate;
		}
	}
	if (sidebar === null && main === null) {
		return { html, applied: false };
	}
	if (sidebar === null) {
		throw new Error('defer-layout-scripts: found the HelpLayout module script but no sidebar script');
	}
	if (main === null) {
		throw new Error('defer-layout-scripts: found the sidebar script but no HelpLayout module script');
	}
	const block = `<template id="${DEFERRED_SCRIPTS_TEMPLATE_ID}">${sidebar.tag}${main.tag}</template>\n${LOADER}`;
	const removals = [sidebar, main].toSorted((left, right) => left.start - right.start);
	const parts: string[] = [];
	let cursor = 0;
	for (const removal of removals) {
		parts.push(html.slice(cursor, removal.start));
		if (removal === main) {
			parts.push(block);
		}
		cursor = removal.end;
	}
	parts.push(html.slice(cursor));
	return { html: parts.join(''), applied: true };
};
