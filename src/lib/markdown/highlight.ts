import cpp from '@shikijs/langs/cpp';
import html from '@shikijs/langs/html';
import javascript from '@shikijs/langs/javascript';
import json from '@shikijs/langs/json';
import powershell from '@shikijs/langs/powershell';
import vb from '@shikijs/langs/vb';
import githubDark from '@shikijs/themes/github-dark';
import githubLight from '@shikijs/themes/github-light';
import { createHighlighterCoreSync } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import { describeError } from '../errors';
import { classNames } from './hast';
import type { HelpHastNode, HelpHastTree } from './transform';

const PLAIN_LANGUAGES = new Set(['text', 'plaintext', 'txt', 'plain']);
// Shiki calls VBScript `vb`; the Help content uses the `vbscript` fence name.
const LANGUAGE_ALIASES: Record<string, string | undefined> = { vbscript: 'vb' };
const THEMES = { light: 'github-light', dark: 'github-dark' };
const LANGUAGE_CLASS = /^language-(.+)$/;
const SIMPLE_LANGUAGE = /^[a-z0-9+#.-]+$/i;

let highlighter: ReturnType<typeof createHighlighterCoreSync> | undefined;

/**
 * Replace every highlightable code fence in the tree with Shiki output. Fences
 * without a language, or with a language that is not loaded, keep their plain
 * `<pre><code>` markup.
 */
export const highlightCodeBlocks = (tree: HelpHastTree, sourcePath: string): void => {
	highlightChildren(tree, sourcePath);
};

const highlightChildren = (parent: HelpHastNode, sourcePath: string): void => {
	const children = parent.children ?? [];
	for (let index = 0; index < children.length; index++) {
		const child = children[index];
		if (child.type !== 'element') {
			continue;
		}
		if (child.tagName === 'pre') {
			const replacement = highlightPre(child, sourcePath);
			if (replacement !== null) {
				children[index] = replacement;
			}
			continue;
		}
		highlightChildren(child, sourcePath);
	}
};

const highlightPre = (pre: HelpHastNode, sourcePath: string): HelpHastNode | null => {
	const code = (pre.children ?? []).find((child) => child.type === 'element' && child.tagName === 'code');
	if (code === undefined) {
		return null;
	}
	const language = codeLanguage(code);
	if (language === null) {
		return null;
	}
	const active = getHighlighter();
	if (!active.getLoadedLanguages().includes(language) && !PLAIN_LANGUAGES.has(language)) {
		return null;
	}
	try {
		const root = active.codeToHast(stripFinalNewline(textContent(code)), {
			lang: language,
			themes: THEMES,
			defaultColor: 'light-dark()',
		});
		const [highlighted] = root.children;
		if (highlighted.type !== 'element') {
			return null;
		}
		return highlighted;
	} catch (error) {
		throw new Error(`Failed to highlight "${language}" code block in ${sourcePath}: ${describeError(error)}`, {
			cause: error,
		});
	}
};

const getHighlighter = (): ReturnType<typeof createHighlighterCoreSync> => {
	if (highlighter === undefined) {
		highlighter = createHighlighterCoreSync({
			themes: [githubLight, githubDark],
			langs: [cpp, html, javascript, json, powershell, vb],
			engine: createJavaScriptRegexEngine(),
		});
	}
	return highlighter;
};

const codeLanguage = (code: HelpHastNode): string | null => {
	const data = (code as CodeNode).data;
	let language = data?.lang;
	if (typeof language !== 'string') {
		for (const name of classNames(code.properties?.className)) {
			const match = LANGUAGE_CLASS.exec(name);
			if (match !== null) {
				language = match[1];
				break;
			}
		}
	}
	if (typeof language !== 'string') {
		return null;
	}
	const normalized = language.trim().toLowerCase();
	if (!SIMPLE_LANGUAGE.test(normalized)) {
		return null;
	}
	const alias = LANGUAGE_ALIASES[normalized];
	if (alias !== undefined) {
		return alias;
	}
	return normalized;
};

interface CodeNode extends HelpHastNode {
	data?: Record<string, unknown>;
}

const textContent = (node: HelpHastNode): string => {
	if (node.type === 'text') {
		return node.value ?? '';
	}
	if (node.type !== 'element') {
		return '';
	}
	return (node.children ?? []).map(textContent).join('');
};

// satteri includes the fence's final newline in the code text. Shiki turns it
// into an extra empty line, so remove exactly one.
const stripFinalNewline = (value: string): string => {
	if (!value.endsWith('\n')) {
		return value;
	}
	return value.slice(0, -1);
};
