import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, posix, resolve } from 'node:path';
import minifyHtml from '@minify-html/node';
import { HTMLElement, TextNode, parse } from 'node-html-parser';
import { isExternalHref } from '../../src/lib/help-url';
import { splitSidebarNavSource } from '../../src/lib/sidebar-nav';
import { MODES, THEME_STORAGE_KEY, themeBootstrapScript } from '../../src/lib/theme';
import { toPosixPath } from './paths';
import { outputFileForUrl, pageUrlForOutputFile } from './served-output';

const { minify } = minifyHtml;

/** The pre-paint theme script every page carries inline in the site build. */
export const THEME_SCRIPT_SOURCE = themeBootstrapScript(THEME_STORAGE_KEY, MODES);

const THEME_SCRIPT_HASH = createHash('sha256').update(THEME_SCRIPT_SOURCE, 'utf8').digest('hex').slice(0, 12);

/** The `_astro` file that carries {@link THEME_SCRIPT_SOURCE} in the archive. */
export const THEME_SCRIPT_NAME = `theme.${THEME_SCRIPT_HASH}.js`;

/** The shared script that draws the chrome around the page content. */
export const CHROME_SCRIPT_NAME = 'chrome.js';

/** The blocks whose markup moves out of the page into the chrome script. */
export const CHROME_SLOTS: readonly { slot: string; selector: string }[] = [
	{ slot: 'h', selector: 'header#top_nav' },
	{ slot: 'n', selector: '.sphinxsidebarwrapper > ul' },
	{ slot: 'f', selector: '.footer' },
];

/** One URL that could not be turned into a working offline link. */
export interface OfflineProblem {
	file: string;
	url: string;
	reason: 'unresolved' | 'unshipped' | 'inline-module';
}

export interface OfflineContext {
	/** The production build root, passed to the shared URL resolver. */
	distRoot: string;
	lang: string;
	/** Values that are placeholders rather than real URLs. */
	allowlist: ReadonlySet<string>;
	/** The chrome markup variants collected from this language's pages. */
	chromeVariants: Map<string, Map<string, string>>;
	/** Minified chrome blocks keyed by their raw markup, so repeats are processed once. */
	chromeCache: Map<string, { html: string; variant: string }>;
}

/** One selector for every URL-bearing element, so each page needs a single tree walk. */
export const URL_SELECTOR =
	'a[href], area[href], link[href], img[src], script[src], source[src], form[action], iframe[src], audio[src], video[src]';

/** The URL-bearing attribute for each tag matched by {@link URL_SELECTOR}. */
export const URL_ATTRIBUTE_BY_TAG: Readonly<Record<string, string | undefined>> = {
	A: 'href',
	AREA: 'href',
	LINK: 'href',
	IMG: 'src',
	SCRIPT: 'src',
	SOURCE: 'src',
	FORM: 'action',
	IFRAME: 'src',
	AUDIO: 'src',
	VIDEO: 'src',
};

const CSS_URL = /url\(\s*(['"]?)([^'")]*)\1\s*\)/g;

/** Convert a build path to the path it has inside one language folder. */
export const withinLanguage = (relative: string, lang: string): string => {
	const normalized = toPosixPath(relative);
	const prefix = `${lang}/`;
	if (normalized.startsWith(prefix)) {
		return normalized.slice(prefix.length);
	}
	return normalized;
};

/**
 * Map a file under the build root to its path inside the language folder.
 * Root-level shared assets are copied next to every language, so `_astro/`
 * and `_static/` keep their names. Other root-level files are not shipped.
 */
export const offlineTargetFor = (targetRel: string, lang: string): string | null => {
	const normalized = toPosixPath(targetRel);
	if (normalized.startsWith(`${lang}/`)) {
		return normalized.slice(lang.length + 1);
	}
	if (normalized.startsWith('_astro/') || normalized.startsWith('_static/')) {
		return normalized;
	}
	return null;
};

/** A page-relative URL from one file in a language folder to another. */
export const relativeHref = (sourceWithinLang: string, targetWithinLang: string): string => {
	const relative = posix.relative(posix.dirname(sourceWithinLang), targetWithinLang);
	if (relative === '') {
		return posix.basename(targetWithinLang);
	}
	return relative;
};

/**
 * Shrink a rewritten offline page. The rewrite re-serializes the parsed DOM,
 * which restores the quoted attributes and inter-tag whitespace that the
 * build's minifier had already removed.
 *
 * Optional end tags (`</p>`, `</li>`, `</td>`, `</head>`, ...) are omitted, as
 * HTML5 allows, so browsers rebuild the same DOM. `node-html-parser` cannot
 * read that shape, so `validateOfflineTree` checks the markup before this runs,
 * and `injectSearchScripts` needs its `</head>` before this runs too.
 */
export const minifyPageHtml = (html: string): string => {
	return minify(Buffer.from(html), {
		keep_closing_tags: false,
		keep_html_and_head_opening_tags: true,
		minify_css: false,
		minify_js: false,
	}).toString('utf8');
};

/** A head tag that only means something on the deployed site. */
const isWebOnlyMeta = (element: HTMLElement): boolean => {
	const property = element.getAttribute('property') ?? '';
	const name = element.getAttribute('name') ?? '';
	if (name === 'description' || name === 'robots') {
		return true;
	}
	return property.startsWith('og:') || name.startsWith('twitter:');
};

/** A canonical or hreflang link, which names an absolute URL on the live site. */
const isWebOnlyLink = (element: HTMLElement): boolean => {
	const rels = (element.getAttribute('rel') ?? '').toLowerCase().split(/\s+/);
	if (rels.includes('canonical')) {
		return true;
	}
	return rels.includes('alternate') && element.getAttribute('hreflang') !== undefined;
};

/** Remove the head tags that mean nothing outside the deployed site. */
const removeWebOnlyHeadTags = (root: HTMLElement): void => {
	for (const meta of root.querySelectorAll('meta')) {
		if (isWebOnlyMeta(meta)) {
			meta.remove();
		}
	}
	for (const link of root.querySelectorAll('link')) {
		if (isWebOnlyLink(link)) {
			link.remove();
		}
	}
	for (const script of root.querySelectorAll('script[type="application/ld+json"]')) {
		script.remove();
	}
};

/**
 * Pagefind's attributes are only read while indexing the website. The archive
 * ships a prepared index instead, so they carry no information on disk.
 */
const removePagefindAttributes = (root: HTMLElement): void => {
	for (const element of root.querySelectorAll('[data-pagefind-body], [data-pagefind-ignore]')) {
		element.removeAttribute('data-pagefind-body');
		element.removeAttribute('data-pagefind-ignore');
	}
};

/**
 * The offline pages keep only the left navigation. The page contents panel and
 * the button that shows it are dropped; the article keeps the right gutter that
 * centers it, so its classes are left alone.
 */
const removeRightSidebar = (root: HTMLElement): void => {
	root.querySelector('#show_right_sidebar')?.remove();
	root.querySelector('#right_sidebar')?.remove();
};

/**
 * Replace the inline theme bootstrap, repeated in every page, with one shared
 * blocking script. It stays in the head and stays synchronous so the saved
 * mode is applied before the first frame.
 */
const shareThemeScript = (root: HTMLElement, source: string, ctx: OfflineContext): void => {
	const themeScript = root.querySelectorAll('head script').find((script) => script.textContent === THEME_SCRIPT_SOURCE);
	if (themeScript === undefined) {
		return;
	}
	themeScript.set_content('');
	themeScript.setAttribute('src', relativeHref(withinLanguage(source, ctx.lang), `_astro/${THEME_SCRIPT_NAME}`));
};

// Shiki writes each line into a `<span class=line>` and separates the lines
// with literal newlines. The parser treats a `<pre>` as raw text, so this runs
// over the serialized block rather than over parsed elements.
const SHIKI_BLOCK = /<pre\s[^>]*class="[^"]*\bshiki\b[^"]*"[^>]*>[\s\S]*?<\/pre>/g;

/**
 * Replace every Shiki-highlighted block with plain `<pre><code>`. Removing the
 * span tags keeps the literal newlines between lines, so the code layout and
 * text survive without any theme markup.
 */
export const flattenShikiBlocks = (html: string): string => {
	return html.replaceAll(SHIKI_BLOCK, (block) => {
		const tagEnd = block.indexOf('>') + 1;
		const body = block
			.slice(tagEnd)
			.replaceAll(/<span\b[^>]*>/g, '')
			.replaceAll('</span>', '');
		return `<pre>${body}`;
	});
};

/**
 * Move the repeated header, sidebar top-level list, and footer into one shared
 * per-language script. A blocking script at each slot inserts its variant while
 * the page is parsed, before the deferred bundle scrolls the sidebar to the
 * current page.
 */
const extractChrome = (root: HTMLElement, source: string, ctx: OfflineContext): void => {
	const src = relativeHref(withinLanguage(source, ctx.lang), `_astro/${CHROME_SCRIPT_NAME}`);
	for (const { slot, selector } of CHROME_SLOTS) {
		const block = root.querySelector(selector);
		if (block === null) {
			continue;
		}
		const raw = block.outerHTML;
		let cached = ctx.chromeCache.get(raw);
		if (cached === undefined) {
			const html = minifyPageHtml(raw);
			const variant = createHash('sha1').update(html, 'utf8').digest('hex').slice(0, 8);
			cached = { html, variant };
			ctx.chromeCache.set(raw, cached);
		}
		let entries = ctx.chromeVariants.get(slot);
		if (entries === undefined) {
			entries = new Map();
			ctx.chromeVariants.set(slot, entries);
		}
		entries.set(cached.variant, cached.html);
		block.insertAdjacentHTML(
			'beforebegin',
			`<script src="${src}" data-slot="${slot}" data-v="${cached.variant}"></script>`,
		);
		block.remove();
	}
};

/** The shared chrome script: insert the variant named by the slot's attributes. */
export const chromeScript = (variants: Record<string, Record<string, string>>): string => {
	return `(function(){var s=document.currentScript;if(!s)return;var m=${JSON.stringify(variants)};var slot=m[s.getAttribute("data-slot")];var html=null;if(slot){html=slot[s.getAttribute("data-v")]||null}if(html){s.insertAdjacentHTML("beforebegin",html)}})();`;
};

/**
 * Rewrite every URL in one built page to a relative path that resolves from
 * disk, remove the language dropdown, the page contents sidebar, and the head
 * tags that point at the live site, and make the client script load as a
 * classic script. Problems are appended to the caller's list.
 */
/**
 * The minifier drops the quotes from a value like `href=/en/cmd/`, and when
 * that value ends in `/` right before `>`, node-html-parser reads the start
 * tag as self-closing. The anchor then parses empty and its text or `<span>`
 * becomes a sibling, which leaves a visible label outside a zero-width link.
 * Move that one node back inside the anchor.
 */
const restoreSplitAnchors = (root: HTMLElement): void => {
	for (const anchor of root.querySelectorAll('a')) {
		if (anchor.childNodes.length > 0 || anchor.getAttribute('href') === undefined) {
			continue;
		}
		const next = anchor.nextSibling;
		if (next === null) {
			continue;
		}
		if (next instanceof TextNode || (next instanceof HTMLElement && next.rawTagName === 'span')) {
			anchor.appendChild(next);
		}
	}
};

export const rewriteHtml = (
	html: string,
	sourceRel: string,
	ctx: OfflineContext,
	problems: OfflineProblem[],
): string => {
	const source = toPosixPath(sourceRel);
	const root = parse(html);
	restoreSplitAnchors(root);
	root.querySelector('#languageDropdown')?.remove();
	removeRightSidebar(root);
	// The trail repeats navigation the archive already draws in the sidebar,
	// so dropping it shrinks every page without changing what it can reach.
	root.querySelector('.breadcrumbs')?.remove();
	removeWebOnlyHeadTags(root);
	removePagefindAttributes(root);

	for (const element of root.querySelectorAll(URL_SELECTOR)) {
		const attribute = URL_ATTRIBUTE_BY_TAG[element.tagName];
		if (attribute === undefined) {
			continue;
		}
		const value = element.getAttribute(attribute);
		if (value === undefined) {
			continue;
		}
		const rewritten = rewriteUrl(value, source, ctx, problems);
		if (rewritten !== value) {
			element.setAttribute(attribute, rewritten);
		}
	}

	for (const script of root.querySelectorAll('script[type="module"]')) {
		if (script.getAttribute('src') === undefined) {
			problems.push({ file: source, url: '', reason: 'inline-module' });
			continue;
		}
		script.removeAttribute('type');
		if (script.getAttribute('defer') === undefined) {
			script.setAttribute('defer', '');
		}
	}

	// After the URL pass: the shared theme file is written later, so the
	// rewriter must not try to resolve its new src against the build output.
	shareThemeScript(root, source, ctx);
	extractChrome(root, source, ctx);

	return flattenShikiBlocks(root.toString());
};

const moduleBundleCache = new Map<string, Promise<string>>();

/**
 * Turn one emitted module chunk into a classic script. Astro may split shared
 * modules into another chunk, and a classic script cannot use a static import,
 * so bundle the chunk and its imports instead of only wrapping the source.
 * Bundling also keeps the chunk's top-level names out of the global scope.
 */
export const bundleModuleChunk = (sourcePath: string): Promise<string> => {
	const cached = moduleBundleCache.get(sourcePath);
	if (cached !== undefined) {
		return cached;
	}
	const bundle = (async (): Promise<string> => {
		const result = await Bun.build({
			entrypoints: [sourcePath],
			format: 'iife',
			target: 'browser',
			minify: true,
			write: false,
			// The installed bun-types omit `write`, which the runtime accepts.
		} as Bun.BuildConfig);
		if (!result.success || result.outputs.length !== 1) {
			const messages = result.logs.map((log) => log.message).join('; ');
			throw new Error(`local-help: could not bundle ${sourcePath}: ${messages}`);
		}
		return result.outputs[0].text();
	})();
	moduleBundleCache.set(sourcePath, bundle);
	return bundle;
};

const scriptMinifier = new Bun.Transpiler({
	loader: 'js',
	minifyWhitespace: true,
	minifySyntax: true,
	// The installed bun-types omit the minify options, which the runtime accepts.
} as Bun.TranspilerOptions);

/** Minify one generated classic script without changing its syntax level. */
export const minifyScript = (source: string): string => {
	return scriptMinifier.transformSync(source);
};

/**
 * Minify the runtime half of a sidebar script. The `window.__HELP_NAV=`
 * payload line stays byte-identical because the sidebar validators parse it.
 */
export const minifySidebarNavSource = (source: string): string => {
	const { payload, runtime } = splitSidebarNavSource(source);
	return payload + minifyScript(runtime);
};

/** Rewrite `url(...)` references in one built stylesheet. */ export const rewriteCss = (
	css: string,
	sourceRel: string,
	ctx: OfflineContext,
	problems: OfflineProblem[],
): string => {
	const source = toPosixPath(sourceRel);
	return css.replaceAll(CSS_URL, (match, quote: string, value: string) => {
		const rewritten = rewriteUrl(value, source, ctx, problems);
		if (rewritten === value) {
			return match;
		}
		return `url(${quote}${rewritten}${quote})`;
	});
};

const SVG_PATH = /\.svg$/i;

/**
 * Replace each local SVG reference in a rewritten stylesheet with a data URI.
 * Chromium fetches mask images with CORS, which blocks every file:// asset,
 * so a masked SVG icon would otherwise not appear when the Help is opened
 * from disk. Everything else keeps its relative path.
 */
export const inlineSvgUrls = (css: string, cssFile: string): string => {
	return css.replaceAll(CSS_URL, (match, quote: string, value: string) => {
		const trimmed = value.trim();
		if (trimmed === '' || trimmed.startsWith('#') || isExternalHref(trimmed)) {
			return match;
		}
		const path = trimmed.split('#')[0].split('?')[0];
		if (!SVG_PATH.test(path)) {
			return match;
		}
		const target = resolve(dirname(cssFile), path);
		if (!existsSync(target)) {
			return match;
		}
		const data = readFileSync(target).toString('base64');
		return `url("data:image/svg+xml;base64,${data}")`;
	});
};

const rewriteUrl = (value: string, sourceRel: string, ctx: OfflineContext, problems: OfflineProblem[]): string => {
	const trimmed = value.trim();
	if (trimmed === '' || trimmed.startsWith('#')) {
		return value;
	}
	if (ctx.allowlist.has(value) || ctx.allowlist.has(trimmed)) {
		return value;
	}
	if (isExternalHref(trimmed)) {
		return value;
	}
	const pageUrl = pageUrlForOutputFile(sourceRel);
	const resolution = outputFileForUrl(ctx.distRoot, trimmed, pageUrl);
	if (resolution.status === 'external') {
		return value;
	}
	if (resolution.status === 'missing') {
		problems.push({ file: sourceRel, url: value, reason: 'unresolved' });
		return value;
	}
	const targetWithinLang = offlineTargetFor(resolution.file, ctx.lang);
	if (targetWithinLang === null) {
		problems.push({ file: sourceRel, url: value, reason: 'unshipped' });
		return value;
	}
	const parsed = new URL(trimmed, pageUrl);
	const relative = relativeHref(withinLanguage(sourceRel, ctx.lang), targetWithinLang);
	return `${relative}${parsed.search}${parsed.hash}`;
};
