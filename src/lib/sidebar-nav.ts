import { createHash } from 'node:crypto';
import type { Lang } from './langs';
import type { Nav, NavNode } from './nav';
import { getSiteDataSync } from './site';

/**
 * One link in the shared sidebar payload: `[text, href]` for an internal link
 * and `[text, href, 1]` for an external one. The third element keeps the flag
 * from taking a whole key, because the payload is repeated for every language.
 */
type SidebarNode = [text: string, href: string] | [text: string, href: string, external: 1];

/** The expanded branch of every section, keyed by the served section URL. */
type SidebarSections = Record<string, SidebarNode[]>;

const NAV_GLOBAL = 'window.__HELP_NAV';

const ASSET_PREFIX = '/_astro/sidebar-nav-';

/**
 * Draws the current section's branch from the shared payload.
 *
 * It runs before the `help.ts` module, so `scrollToCurrent()` sees the list.
 * Local Help serves it as a classic script, so it stays plain ES5: no modules,
 * no dynamic imports, and no fetch. Under `file:` it rewrites the served links
 * to the page-relative files the local archive contains.
 */
const NAV_RUNTIME = `(function () {
	var data = window.__HELP_NAV;
	if (!data) {
		return;
	}
	var sidebar = document.getElementById("sidebar");
	if (!sidebar) {
		return;
	}
	var section = sidebar.getAttribute("data-nav-section");
	if (!section) {
		return;
	}
	var wrapper = sidebar.querySelector(".sphinxsidebarwrapper");
	if (!wrapper) {
		return;
	}
	var topList = directChild(wrapper, "UL");
	if (!topList) {
		return;
	}
	var parent = null;
	for (var i = 0; i < topList.children.length; i++) {
		var item = topList.children[i];
		if (item.tagName === "LI" && item.classList.contains("current")) {
			parent = item;
			break;
		}
	}
	if (!parent || directChild(parent, "UL")) {
		return;
	}
	var branch = data[section];
	if (!branch || branch.length === 0) {
		return;
	}
	var current = sidebar.getAttribute("data-nav-current") || "";
	var root = fileRoot();
	var list = document.createElement("ul");
	list.className = "list-none p-0 pl-4";
	var marked = false;
	for (var j = 0; j < branch.length; j++) {
		var node = branch[j];
		var entry = document.createElement("li");
		entry.className = "toctree-l2";
		var anchor = document.createElement("a");
		anchor.setAttribute("href", fileHref(node, root));
		if (!marked && current !== "" && node[1] === current) {
			anchor.setAttribute("aria-current", "page");
			entry.className += " current";
			marked = true;
		}
		var span = document.createElement("span");
		span.textContent = node[0];
		anchor.appendChild(span);
		entry.appendChild(anchor);
		list.appendChild(entry);
	}
	if (marked) {
		list.className += " current";
	}
	parent.appendChild(list);

	function directChild(element, tag) {
		for (var k = 0; k < element.children.length; k++) {
			if (element.children[k].tagName === tag) {
				return element.children[k];
			}
		}
		return null;
	}

	function fileRoot() {
		if (location.protocol !== "file:") {
			return null;
		}
		var script = document.currentScript;
		if (script && script.src) {
			try {
				var base = new URL("../", script.src);
				var parts = decodeURIComponent(base.pathname).split("/");
				var lang = parts[parts.length - 2];
				if (lang) {
					return { base: base.href, lang: lang };
				}
			} catch (error) {
				// Fall through to the path lookup below.
			}
		}
		var path = decodeURIComponent(location.pathname);
		var match = /\\/Help\\/([^/]+)\\//.exec(path);
		if (!match) {
			return null;
		}
		var offset = location.href.indexOf(path);
		if (offset < 0) {
			return null;
		}
		return {
			base: location.href.slice(0, offset + match.index + match[0].length),
			lang: match[1]
		};
	}

	function fileHref(node, root) {
		var href = node[1];
		if (!root || (node.length > 2 && node[2] === 1)) {
			return href;
		}
		var prefix = "/" + root.lang + "/";
		if (href.indexOf(prefix) !== 0) {
			return href;
		}
		var rest = href.slice(prefix.length);
		if (rest === "" || rest.charAt(rest.length - 1) === "/") {
			rest += "index.html";
		} else {
			rest += ".html";
		}
		try {
			return new URL(decodeURIComponent(rest), root.base).href;
		} catch (error) {
			return href;
		}
	}
})();`;

const toSidebarNode = (node: NavNode): SidebarNode => {
	if (node.external) {
		return [node.text, node.href, 1];
	}
	return [node.text, node.href];
};

/** Sections without children are left out; the runtime draws nothing for them. */
export const serializeSidebarSections = (nav: Nav): SidebarSections => {
	const sections: SidebarSections = {};
	for (const [key, children] of Object.entries(nav.sections)) {
		if (children.length === 0) {
			continue;
		}
		sections[key] = children.map(toSidebarNode);
	}
	return sections;
};

/**
 * `JSON.stringify` leaves `<` alone, so an inline copy of the payload could end
 * the script element early. Replacing it with the `<` escape keeps the
 * same value and keeps the source safe to embed.
 */
const escapeJson = (sections: SidebarSections): string => {
	return JSON.stringify(sections).replaceAll('<', '\\u003C');
};

const buildSource = (nav: Nav): string => {
	return `${NAV_GLOBAL}=${escapeJson(serializeSidebarSections(nav))};\n${NAV_RUNTIME}\n`;
};

interface SidebarNavAsset {
	source: string;
	src: string;
}

// A language's nav lives for the whole content cache lifetime, so the source
// and its hash are computed once per process and dropped with that cache.
const assetCache = new WeakMap<Nav, SidebarNavAsset>();

const assetFor = (lang: Lang): SidebarNavAsset => {
	const nav = getSiteDataSync(lang).nav;
	const cached = assetCache.get(nav);
	if (cached !== undefined) {
		return cached;
	}
	const source = buildSource(nav);
	const hash = createHash('sha256').update(source, 'utf8').digest('hex').slice(0, 12);
	const asset: SidebarNavAsset = { source, src: `${ASSET_PREFIX}${lang}.${hash}.js` };
	assetCache.set(nav, asset);
	return asset;
};

/** The complete classic-script source for one language. */
export const sidebarNavSource = (lang: Lang): string => {
	return assetFor(lang).source;
};

/** The hashed `/_astro` URL the pages load. */
export const sidebarNavSrc = (lang: Lang): string => {
	return assetFor(lang).src;
};

const OWNER = `${NAV_GLOBAL}=`;
const TERMINATOR = ';\n';

const payloadRange = (source: string): { start: number; end: number } => {
	const owner = source.indexOf(OWNER);
	if (owner === -1) {
		throw new Error('sidebar nav source has no payload');
	}
	const start = owner + OWNER.length;
	const end = source.indexOf(TERMINATOR, start);
	if (end === -1) {
		throw new Error('sidebar nav source has no payload terminator');
	}
	return { start, end };
};

/** Split a sidebar source into its payload line and the runtime that follows it. */
export const splitSidebarNavSource = (source: string): { payload: string; runtime: string } => {
	const range = payloadRange(source);
	const end = range.end + TERMINATOR.length;
	return { payload: source.slice(0, end), runtime: source.slice(end) };
};

/** Read the payload back out of a source file. */
export const parseSidebarNavSource = (source: string): SidebarSections => {
	const range = payloadRange(source);
	return JSON.parse(source.slice(range.start, range.end)) as SidebarSections;
};

/**
 * Remove a link from every section, keeping the runtime untouched. Local Help
 * uses this to drop the license page, which it does not archive.
 */
export const filterSidebarNavSource = (source: string, removedHref: string): string => {
	const sections = parseSidebarNavSource(source);
	for (const [key, nodes] of Object.entries(sections)) {
		sections[key] = nodes.filter((node) => node[1] !== removedHref);
	}
	const range = payloadRange(source);
	return `${source.slice(0, range.start)}${escapeJson(sections)}${source.slice(range.end)}`;
};
