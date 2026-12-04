import { readFileSync, writeFileSync } from 'node:fs';
import { relative, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { LANGS, type Lang } from '../../src/lib/langs';
import { getDocnames, helpPageFilePath } from '../../src/lib/site';

/**
 * One-off repair tool for the Markdown audit findings
 * (categories 1-5). Dry-run by default; `--write` applies, `--verify`
 * renders before and after through the real Help pipeline.
 *
 * Run from the repository root:
 *   bun run scripts/oneoff/fix-help-markdown.ts --pattern=lone-cr
 */

type Eol = '' | '\n' | '\r' | '\r\n';

interface Line {
	text: string;
	eol: Eol;
}

type Pattern = 'lone-cr' | 'broken-bold' | 'leading-quote' | 'angle-brackets' | 'empty-heading';

const ALL_PATTERNS: readonly Pattern[] = ['lone-cr', 'broken-bold', 'leading-quote', 'angle-brackets', 'empty-heading'];

interface Detail {
	file: string;
	line: number;
	before: string;
	after: string;
}

interface FileResult {
	lines: Line[];
	details: Detail[];
	/** Units compared by `--expect-lines`; the meaning is pattern-specific. */
	lineUnits: number;
	/** Units compared by `--expect-tokens`. */
	tokenUnits: number;
	counts: Map<string, number>;
}

interface ContentFile {
	lang: Lang;
	key: string;
	absolute: string;
}

interface Change {
	file: ContentFile;
	beforeRaw: string;
	afterRaw: string;
}

interface RunResult {
	name: Pattern;
	filesChanged: number;
	changes: Change[];
	details: Detail[];
	lineUnits: number;
	tokenUnits: number;
	counts: Map<string, number>;
	failures: string[];
}

interface Options {
	patterns: Pattern[];
	write: boolean;
	verify: boolean;
	expectFiles: number | null;
	expectLines: number | null;
	expectTokens: number | null;
	langs: Lang[] | null;
	filter: string | null;
	limitReport: number;
	verbose: boolean;
	json: boolean;
}

const USAGE = [
	'Usage: bun run scripts/oneoff/fix-help-markdown.ts [--pattern=<name>] [--write] [--verify]',
	'  --pattern=<name>   lone-cr, broken-bold, leading-quote, angle-brackets, empty-heading, or all.',
	'                     Defaults to all for a dry run. --write and --verify need exactly one pattern.',
	'  --write            Apply the changes. Without it the script only reports.',
	'  --verify           Render before and after with renderHelpPage and check the category invariant.',
	'  --expect-files=N   Fail unless the number of changed files is N.',
	'  --expect-lines=N   Fail unless the pattern line count is N.',
	'  --expect-tokens=N  Fail unless the pattern token count is N.',
	'  --lang=<list>      Restrict to languages, for example en,ja.',
	'  --filter=<text>    Restrict to file paths containing text.',
	'  --limit-report=N   Detail lines printed per pattern (default 20).',
	'  --verbose          Print every detail line.',
	'  --json             Print a machine-readable summary.',
].join('\n');

const messageOf = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};

const parseInteger = (flag: string, value: string): number => {
	const parsed = Number(value);
	if (!Number.isInteger(parsed) || parsed < 0) {
		throw new Error(`${flag} needs a non-negative integer, got "${value}"`);
	}
	return parsed;
};

const parsePattern = (value: string): Pattern => {
	if (value === 'all') {
		throw new Error('use --pattern=all only as the whole list');
	}
	const match = ALL_PATTERNS.find((pattern) => pattern === value);
	if (match === undefined) {
		throw new Error(`Unknown pattern "${value}"`);
	}
	return match;
};

const parseLang = (value: string): Lang => {
	const match = LANGS.find((lang) => lang === value);
	if (match === undefined) {
		throw new Error(`Unknown language "${value}"`);
	}
	return match;
};

interface ParseState {
	options: Options;
	requested: Pattern[];
	all: boolean;
	langs: Lang[];
}

const applyOption = (state: ParseState, flag: string, value: string): void => {
	const { options } = state;
	if (flag === '--pattern') {
		for (const piece of value.split(',')) {
			const trimmed = piece.trim();
			if (trimmed === '') {
				continue;
			}
			if (trimmed === 'all') {
				state.all = true;
				continue;
			}
			state.requested.push(parsePattern(trimmed));
		}
		return;
	}
	if (flag === '--lang') {
		for (const piece of value.split(',')) {
			const trimmed = piece.trim();
			if (trimmed !== '') {
				state.langs.push(parseLang(trimmed));
			}
		}
		return;
	}
	if (flag === '--filter') {
		options.filter = value;
		return;
	}
	if (flag === '--expect-files') {
		options.expectFiles = parseInteger(flag, value);
		return;
	}
	if (flag === '--expect-lines') {
		options.expectLines = parseInteger(flag, value);
		return;
	}
	if (flag === '--expect-tokens') {
		options.expectTokens = parseInteger(flag, value);
		return;
	}
	if (flag === '--limit-report') {
		options.limitReport = parseInteger(flag, value);
		return;
	}
	throw new Error(`Unknown option "${flag}"`);
};

const parseArgs = (argv: readonly string[]): Options => {
	const state: ParseState = {
		options: {
			patterns: [],
			write: false,
			verify: false,
			expectFiles: null,
			expectLines: null,
			expectTokens: null,
			langs: null,
			filter: null,
			limitReport: 20,
			verbose: false,
			json: false,
		},
		requested: [],
		all: false,
		langs: [],
	};
	const { options } = state;
	for (const arg of argv) {
		if (arg === '--write') {
			options.write = true;
			continue;
		}
		if (arg === '--verify') {
			options.verify = true;
			continue;
		}
		if (arg === '--verbose') {
			options.verbose = true;
			continue;
		}
		if (arg === '--json') {
			options.json = true;
			continue;
		}
		if (arg === '--help' || arg === '-h') {
			console.log(USAGE);
			process.exit(0);
		}
		if (!arg.startsWith('--')) {
			throw new Error(`Unexpected argument "${arg}"`);
		}
		const equals = arg.indexOf('=');
		if (equals === -1) {
			throw new Error(`Option ${arg} needs a value`);
		}
		applyOption(state, arg.slice(0, equals), arg.slice(equals + 1));
	}
	if (state.all) {
		options.patterns = [...ALL_PATTERNS];
	} else {
		options.patterns = [...new Set(state.requested)];
	}
	if (options.patterns.length === 0) {
		options.patterns = [...ALL_PATTERNS];
	}
	if (options.write && options.patterns.length !== 1) {
		throw new Error('--write needs exactly one --pattern');
	}
	if (options.verify && options.patterns.length !== 1) {
		throw new Error('--verify needs exactly one --pattern');
	}
	if (state.langs.length > 0) {
		options.langs = [...new Set(state.langs)];
	}
	return options;
};

const splitLines = (text: string): Line[] => {
	const lines: Line[] = [];
	const pattern = /\r\n|\r|\n/g;
	let start = 0;
	for (const match of text.matchAll(pattern)) {
		lines.push({ text: text.slice(start, match.index), eol: match[0] as Eol });
		start = match.index + match[0].length;
	}
	lines.push({ text: text.slice(start), eol: '' });
	return lines;
};

const joinLines = (lines: readonly Line[]): string => {
	let text = '';
	for (const line of lines) {
		text += line.text + line.eol;
	}
	return text;
};

const eolLabel = (eol: Eol): string => {
	if (eol === '\r\n') {
		return 'CRLF';
	}
	if (eol === '\r') {
		return 'CR';
	}
	if (eol === '\n') {
		return 'LF';
	}
	return 'none';
};

const dominantEol = (lines: readonly Line[]): Eol => {
	const counts = new Map<Eol, number>();
	for (const line of lines) {
		counts.set(line.eol, (counts.get(line.eol) ?? 0) + 1);
	}
	const crlf = counts.get('\r\n') ?? 0;
	const lf = counts.get('\n') ?? 0;
	const cr = counts.get('\r') ?? 0;
	if (crlf > 0 && crlf >= lf && crlf >= cr) {
		return '\r\n';
	}
	if (lf > 0 && lf >= cr) {
		return '\n';
	}
	if (cr > 0) {
		return '\r';
	}
	return '\r\n';
};

const OPEN_FENCE = /^[ \t]{0,3}(`{3,}|~{3,})(.*)$/;
const CLOSE_FENCE = /^[ \t]{0,3}(`{3,}|~{3,})[ \t]*$/;

const scanFences = (texts: readonly string[]): boolean[] => {
	const flags = texts.map(() => false);
	let openCharacter = '';
	let openLength = 0;
	let inside = false;
	for (let index = 0; index < texts.length; index++) {
		const text = texts[index];
		if (!inside) {
			const match = OPEN_FENCE.exec(text);
			if (match === null) {
				continue;
			}
			const fence = match[1];
			const info = match[2];
			if (fence[0] === '`' && info.includes('`')) {
				continue;
			}
			inside = true;
			openCharacter = fence[0];
			openLength = fence.length;
			flags[index] = true;
			continue;
		}
		flags[index] = true;
		const match = CLOSE_FENCE.exec(text);
		if (match !== null && match[1][0] === openCharacter && match[1].length >= openLength) {
			inside = false;
		}
	}
	return flags;
};

const maskComments = (texts: readonly string[]): string[] => {
	const result: string[] = [];
	let inside = false;
	for (const text of texts) {
		const chars = text.split('');
		let index = 0;
		while (index < chars.length) {
			if (!inside) {
				const start = text.indexOf('<!--', index);
				if (start === -1) {
					break;
				}
				for (let position = start; position < start + 4; position++) {
					chars[position] = ' ';
				}
				inside = true;
				index = start + 4;
				continue;
			}
			const end = text.indexOf('-->', index);
			if (end === -1) {
				for (let position = index; position < chars.length; position++) {
					chars[position] = ' ';
				}
				break;
			}
			for (let position = index; position < end + 3; position++) {
				chars[position] = ' ';
			}
			inside = false;
			index = end + 3;
		}
		result.push(chars.join(''));
	}
	return result;
};

const countBackslashesBefore = (text: string, index: number): number => {
	let count = 0;
	for (let position = index - 1; position >= 0 && text[position] === '\\'; position--) {
		count++;
	}
	return count;
};

const maskInlineCode = (text: string): string => {
	const runs: { start: number; length: number }[] = [];
	for (const match of text.matchAll(/`+/g)) {
		const start = match.index;
		if (countBackslashesBefore(text, start) % 2 === 1) {
			continue;
		}
		runs.push({ start, length: match[0].length });
	}
	const chars = text.split('');
	const used = runs.map(() => false);
	for (let left = 0; left < runs.length; left++) {
		if (used[left]) {
			continue;
		}
		for (let right = left + 1; right < runs.length; right++) {
			if (used[right] || runs[right].length !== runs[left].length) {
				continue;
			}
			for (let position = runs[left].start; position < runs[right].start + runs[right].length; position++) {
				chars[position] = ' ';
			}
			used[left] = true;
			used[right] = true;
			break;
		}
	}
	return chars.join('');
};

interface FileContext {
	lines: Line[];
	/** HTML comments replaced by spaces; inline code left intact. */
	plain: string[];
	/** Inline code and HTML comments replaced by spaces. */
	masked: string[];
	/** True for every line inside a fenced block, including the delimiters. */
	fenced: boolean[];
}

const buildContext = (lines: Line[]): FileContext => {
	const plain = maskComments(lines.map((line) => line.text));
	const fenced = scanFences(plain);
	const masked = plain.map((text, index) => {
		if (fenced[index]) {
			return text;
		}
		return maskInlineCode(text);
	});
	return { lines, plain, masked, fenced };
};

const bump = (counts: Map<string, number>, name: string, amount = 1): void => {
	counts.set(name, (counts.get(name) ?? 0) + amount);
};

const applyLoneCr = (context: FileContext): FileResult | null => {
	const eol = dominantEol(context.lines);
	const details: Detail[] = [];
	const lines: Line[] = [];
	let units = 0;
	for (let index = 0; index < context.lines.length; index++) {
		const line = context.lines[index];
		if (line.eol !== '\r') {
			lines.push(line);
			continue;
		}
		units++;
		lines.push({ text: line.text, eol });
		details.push({
			file: '',
			line: index + 1,
			before: `${line.text} <CR>`,
			after: `${line.text} <${eolLabel(eol)}>`,
		});
	}
	if (units === 0) {
		return null;
	}
	return { lines, details, lineUnits: units, tokenUnits: 0, counts: new Map() };
};

const applyBrokenBold = (context: FileContext): FileResult | null => {
	const { lines, masked, fenced } = context;
	const result: Line[] = [];
	const details: Detail[] = [];
	let units = 0;
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		if (
			index + 1 < lines.length &&
			!fenced[index] &&
			!fenced[index + 1] &&
			masked[index].endsWith('\\**') &&
			masked[index + 1].startsWith('**')
		) {
			const next = lines[index + 1];
			const left = line.text.slice(0, -3);
			const right = next.text.slice(2);
			let merged = left + right;
			if (left.length > 0 && right.length > 0 && !/\s$/.test(left) && !/^\s/.test(right)) {
				merged = `${left} ${right}`;
			}
			result.push({ text: merged, eol: next.eol });
			details.push({ file: '', line: index + 1, before: line.text, after: merged });
			units++;
			index++;
			continue;
		}
		result.push(line);
	}
	if (units === 0) {
		return null;
	}
	return { lines: result, details, lineUnits: units, tokenUnits: 0, counts: new Map() };
};

const MENU_PATH = /^>+\s*\*\*/;
const QUOTE_RUN = /^>+/;
const CODE_PROMPT = /^>+editor\.ExecuteCommandByID/;

const applyLeadingQuote = (context: FileContext): FileResult | null => {
	const { lines, masked, fenced } = context;
	const result: Line[] = [];
	const details: Detail[] = [];
	const counts = new Map<string, number>();
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		if (fenced[index]) {
			if (!CODE_PROMPT.test(line.text)) {
				result.push(line);
				continue;
			}
			const after = line.text.replace(QUOTE_RUN, '');
			result.push({ text: after, eol: line.eol });
			details.push({ file: '', line: index + 1, before: line.text, after });
			bump(counts, 'code');
			continue;
		}
		if (MENU_PATH.test(masked[index])) {
			const after = line.text.replace(QUOTE_RUN, '\\>');
			result.push({ text: after, eol: line.eol });
			details.push({ file: '', line: index + 1, before: line.text, after });
			bump(counts, 'menu');
			continue;
		}
		if (!QUOTE_RUN.test(masked[index])) {
			result.push(line);
			continue;
		}
		const after = line.text.replace(QUOTE_RUN, '');
		result.push({ text: after, eol: line.eol });
		details.push({ file: '', line: index + 1, before: line.text, after });
		bump(counts, 'prose');
	}
	if (details.length === 0) {
		return null;
	}
	return { lines: result, details, lineUnits: details.length, tokenUnits: 0, counts };
};

const SNIPPET_SUFFIX = '/howto/plugin/plugin_snippets.md';
const ANCHOR_LINE = /^\s*<a [^<>]*>[^<>]*<\/a>\s*$/;
const TAG_PATTERN = /<\/?([A-Za-z][A-Za-z0-9-]*)(?:\s[^<>]*?)?\/?>/g;
const RAW_TAGS = new Set(['br', 'td', 'tr', 'th', 'table', 'tbody', 'thead', 'tfoot', 'img', 'style']);
const RAW_FILE_ALLOWLIST = new Set(['src/content/help/ko/faq/setup/setup_download.md']);

interface EscapedLine {
	text: string;
	tokens: number;
}

const escapeTags = (text: string, masked: string, fileKey: string): EscapedLine | null => {
	if (RAW_FILE_ALLOWLIST.has(fileKey)) {
		return null;
	}
	const insertions: number[] = [];
	let tokens = 0;
	for (const match of masked.matchAll(TAG_PATTERN)) {
		const start = match.index;
		const token = match[0];
		const name = match[1].toLowerCase();
		if (RAW_TAGS.has(name)) {
			continue;
		}
		const end = start + token.length;
		if (countBackslashesBefore(text, start) % 2 === 1) {
			continue;
		}
		tokens++;
		insertions.push(start);
		if (countBackslashesBefore(text, end - 1) % 2 === 0) {
			insertions.push(end - 1);
		}
	}
	if (tokens === 0) {
		return null;
	}
	insertions.sort((left, right) => right - left);
	let escaped = text;
	for (const position of insertions) {
		escaped = `${escaped.slice(0, position)}\\${escaped.slice(position)}`;
	}
	return { text: escaped, tokens };
};

const applyAngleBrackets = (context: FileContext, fileKey: string): FileResult | null => {
	const details: Detail[] = [];
	const counts = new Map<string, number>();
	let lines = context.lines;
	let sourceIndex: number[] | null = null;
	let wrapped = 0;
	if (fileKey.endsWith(SNIPPET_SUFFIX)) {
		const indexMap: number[] = [];
		const wrappedLines: Line[] = [];
		for (let index = 0; index < lines.length; index++) {
			const line = lines[index];
			if (!context.fenced[index] && ANCHOR_LINE.test(context.masked[index])) {
				wrappedLines.push({ text: '```html', eol: line.eol });
				indexMap.push(-1);
				wrappedLines.push(line);
				indexMap.push(index);
				wrappedLines.push({ text: '```', eol: line.eol });
				indexMap.push(-1);
				wrapped++;
				details.push({
					file: '',
					line: index + 1,
					before: line.text,
					after: `\`\`\`html${line.eol}${line.text}${line.eol}\`\`\``,
				});
				continue;
			}
			wrappedLines.push(line);
			indexMap.push(index);
		}
		if (wrapped > 0) {
			lines = wrappedLines;
			sourceIndex = indexMap;
		}
	}
	bump(counts, 'wrapped', wrapped);
	let view = context;
	if (sourceIndex !== null) {
		view = buildContext(lines);
	}
	const result: Line[] = [];
	let tokens = 0;
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		if (view.fenced[index]) {
			result.push(line);
			continue;
		}
		const escaped = escapeTags(line.text, view.masked[index], fileKey);
		if (escaped === null) {
			result.push(line);
			continue;
		}
		tokens += escaped.tokens;
		result.push({ text: escaped.text, eol: line.eol });
		const reported = sourceIndex === null ? index : sourceIndex[index];
		if (reported < 0) {
			continue;
		}
		details.push({ file: '', line: reported + 1, before: line.text, after: escaped.text });
	}
	bump(counts, 'escaped', tokens);
	if (wrapped === 0 && tokens === 0) {
		return null;
	}
	return { lines: result, details, lineUnits: wrapped, tokenUnits: tokens, counts };
};

const EMPTY_HEADING = /^#{1,6}[ \t]*$/;

const applyEmptyHeading = (context: FileContext): FileResult | null => {
	// Inline code is left intact here: a heading whose whole text is a code span
	// such as `### `/rr`` is not empty.
	const { lines, plain, fenced } = context;
	const remove = new Set<number>();
	const details: Detail[] = [];
	for (let index = 0; index < lines.length; index++) {
		if (fenced[index] || !EMPTY_HEADING.test(plain[index])) {
			continue;
		}
		if (index === 0) {
			throw new Error('empty heading on the first line');
		}
		const previous = lines[index - 1];
		if (previous.text.trim() !== '') {
			throw new Error(`empty heading at line ${index + 1} has no blank line before it`);
		}
		if (index + 1 < lines.length && lines[index + 1].text.trim() !== '') {
			throw new Error(`empty heading at line ${index + 1} has no blank line after it`);
		}
		remove.add(index);
		remove.add(index - 1);
		details.push({ file: '', line: index + 1, before: lines[index].text, after: '(removed)' });
	}
	if (remove.size === 0) {
		return null;
	}
	const result = lines.filter((_, index) => !remove.has(index));
	return { lines: result, details, lineUnits: details.length, tokenUnits: 0, counts: new Map() };
};

const applyPattern = (pattern: Pattern, context: FileContext, fileKey: string): FileResult | null => {
	if (pattern === 'lone-cr') {
		return applyLoneCr(context);
	}
	if (pattern === 'broken-bold') {
		return applyBrokenBold(context);
	}
	if (pattern === 'leading-quote') {
		return applyLeadingQuote(context);
	}
	if (pattern === 'angle-brackets') {
		return applyAngleBrackets(context, fileKey);
	}
	return applyEmptyHeading(context);
};

const listFiles = (options: Options): ContentFile[] => {
	const langs = options.langs ?? [...LANGS];
	const files: ContentFile[] = [];
	for (const lang of langs) {
		for (const docname of getDocnames(lang).list) {
			const absolute = helpPageFilePath(lang, docname);
			const key = relative(process.cwd(), absolute).split(sep).join('/');
			if (options.filter !== null && !key.includes(options.filter)) {
				continue;
			}
			files.push({ lang, key, absolute });
		}
	}
	return files;
};

const stripBom = (text: string): { bom: string; body: string } => {
	if (text.startsWith('\uFEFF')) {
		return { bom: '\uFEFF', body: text.slice(1) };
	}
	return { bom: '', body: text };
};

const runPattern = (pattern: Pattern, files: readonly ContentFile[]): RunResult => {
	const run: RunResult = {
		name: pattern,
		filesChanged: 0,
		changes: [],
		details: [],
		lineUnits: 0,
		tokenUnits: 0,
		counts: new Map(),
		failures: [],
	};
	for (const file of files) {
		let raw: string;
		try {
			raw = readFileSync(file.absolute, 'utf8');
		} catch (error) {
			run.failures.push(`${file.key}: ${messageOf(error)}`);
			continue;
		}
		const { bom, body } = stripBom(raw);
		let result: FileResult | null;
		try {
			result = applyPattern(pattern, buildContext(splitLines(body)), file.key);
		} catch (error) {
			run.failures.push(`${file.key}: ${messageOf(error)}`);
			continue;
		}
		if (result === null) {
			continue;
		}
		run.filesChanged++;
		run.lineUnits += result.lineUnits;
		run.tokenUnits += result.tokenUnits;
		for (const [name, value] of result.counts) {
			bump(run.counts, name, value);
		}
		for (const detail of result.details) {
			run.details.push({ ...detail, file: file.key });
		}
		run.changes.push({ file, beforeRaw: raw, afterRaw: bom + joinLines(result.lines) });
	}
	return run;
};

const normalizeHtml = (html: string): string => {
	return html
		.replaceAll(/id="id\d+"/g, 'id="idN"')
		.replaceAll(/href="#id\d+"/g, 'href="#idN"')
		.replaceAll(/>\s+</g, '><');
};

const RAW_TAG_COUNT = /<\/?(br|td|tr|th|table|tbody|thead|tfoot|img|style)\b/gi;

const countRawTags = (text: string): number => {
	const matches = text.match(RAW_TAG_COUNT);
	if (matches === null) {
		return 0;
	}
	return matches.length;
};

const countOccurrences = (text: string, needle: string): number => {
	return text.split(needle).length - 1;
};

const verifyChange = (pattern: Pattern, change: Change, before: string, after: string): string[] => {
	const failures: string[] = [];
	const key = change.file.key;
	if (pattern === 'lone-cr') {
		if (before !== after) {
			failures.push(`${key}: HTML changed`);
		}
		return failures;
	}
	if (pattern === 'empty-heading') {
		if (normalizeHtml(before) !== normalizeHtml(after)) {
			failures.push(`${key}: HTML changed after ID normalization`);
		}
		return failures;
	}
	if (pattern === 'broken-bold') {
		if (!after.includes('<strong')) {
			failures.push(`${key}: no <strong> in the output`);
		}
		if (after.includes('**')) {
			failures.push(`${key}: literal ** still in the output`);
		}
		return failures;
	}
	if (pattern === 'leading-quote') {
		if (after.includes('<blockquote')) {
			failures.push(`${key}: blockquote remains in the output`);
		}
		if (/^>+/m.test(change.afterRaw)) {
			failures.push(`${key}: a line still starts with >`);
		}
		return failures;
	}
	const beforeTags = countRawTags(change.beforeRaw);
	const afterTags = countRawTags(change.afterRaw);
	if (beforeTags !== afterTags) {
		failures.push(`${key}: raw HTML count changed from ${beforeTags} to ${afterTags}`);
	}
	const { body } = stripBom(change.afterRaw);
	const residual = applyPattern('angle-brackets', buildContext(splitLines(body)), key);
	if (residual !== null) {
		failures.push(`${key}: a second pass would still change the file`);
	}
	if (key.endsWith(SNIPPET_SUFFIX)) {
		const addedFence = countOccurrences(change.afterRaw, '```html') > countOccurrences(change.beforeRaw, '```html');
		if (addedFence && countOccurrences(after, '<pre') <= countOccurrences(before, '<pre')) {
			failures.push(`${key}: the wrapped snippet did not become a code block`);
		}
	}
	return failures;
};

const verifyRun = async (run: RunResult): Promise<string[]> => {
	const failures: string[] = [];
	const { renderHelpPage } = await import('../../src/lib/markdown/render');
	for (const change of run.changes) {
		const url = pathToFileURL(change.file.absolute);
		let before: string;
		let after: string;
		try {
			before = renderHelpPage(change.beforeRaw, url).html;
			after = renderHelpPage(change.afterRaw, url).html;
		} catch (error) {
			failures.push(`${change.file.key}: render failed: ${messageOf(error)}`);
			continue;
		}
		failures.push(...verifyChange(run.name, change, before, after));
	}
	return failures;
};

const describeRun = (run: RunResult): string => {
	if (run.name === 'lone-cr') {
		return `${run.lineUnits} lone CR`;
	}
	if (run.name === 'broken-bold') {
		return `${run.lineUnits} merged lines`;
	}
	if (run.name === 'leading-quote') {
		const menu = run.counts.get('menu') ?? 0;
		const prose = run.counts.get('prose') ?? 0;
		const code = run.counts.get('code') ?? 0;
		return `${run.lineUnits} lines (${menu} menu, ${prose} prose, ${code} code)`;
	}
	if (run.name === 'angle-brackets') {
		const wrapped = run.counts.get('wrapped') ?? 0;
		const escaped = run.counts.get('escaped') ?? 0;
		return `${wrapped} wrapped lines, ${escaped} escaped tags`;
	}
	return `${run.lineUnits} headings`;
};

const display = (text: string): string => {
	let flat = text.replaceAll('\r', '\\r').replaceAll('\n', '\\n');
	if (flat.length > 200) {
		flat = `${flat.slice(0, 200)}…`;
	}
	return JSON.stringify(flat);
};

interface Expectation {
	label: string;
	expected: number;
	actual: number;
}

const checkExpectations = (run: RunResult, options: Options): Expectation[] => {
	const expectations: Expectation[] = [];
	if (options.expectFiles !== null) {
		expectations.push({ label: 'files', expected: options.expectFiles, actual: run.filesChanged });
	}
	if (options.expectLines !== null) {
		expectations.push({ label: 'lines', expected: options.expectLines, actual: run.lineUnits });
	}
	if (options.expectTokens !== null) {
		expectations.push({ label: 'tokens', expected: options.expectTokens, actual: run.tokenUnits });
	}
	return expectations;
};

const reportHuman = (runs: readonly RunResult[], expectations: readonly Expectation[], options: Options): void => {
	for (const run of runs) {
		if (run.filesChanged === 0) {
			console.log(`${run.name}: no changes`);
			continue;
		}
		console.log(`${run.name}: ${run.filesChanged} files changed, ${describeRun(run)}`);
		let limit = run.details.length;
		if (!options.verbose) {
			limit = Math.min(limit, options.limitReport);
		}
		for (let index = 0; index < limit; index++) {
			const detail = run.details[index];
			console.log(`  ${detail.file}:${detail.line}`);
			console.log(`    ${display(detail.before)}`);
			console.log(`    ${display(detail.after)}`);
		}
		if (limit < run.details.length) {
			console.log(`  ... ${run.details.length - limit} more (use --verbose)`);
		}
	}
	if (expectations.length === 0) {
		return;
	}
	const mismatches = expectations.filter((expectation) => expectation.expected !== expectation.actual);
	if (mismatches.length === 0) {
		const labels = expectations.map((expectation) => `${expectation.label} ${expectation.expected}`).join(', ');
		console.log(`expected ${labels}: OK`);
		return;
	}
	for (const mismatch of mismatches) {
		console.log(`MISMATCH ${mismatch.label}: expected ${mismatch.expected}, got ${mismatch.actual}`);
	}
};

const reportJson = (runs: readonly RunResult[], expectations: readonly Expectation[]): void => {
	const payload = {
		patterns: runs.map((run) => {
			return {
				name: run.name,
				filesChanged: run.filesChanged,
				lines: run.lineUnits,
				tokens: run.tokenUnits,
				counts: Object.fromEntries(run.counts),
				failures: run.failures,
			};
		}),
		expectations,
	};
	console.log(JSON.stringify(payload, null, 2));
};

const main = async (): Promise<number> => {
	let options: Options;
	try {
		options = parseArgs(Bun.argv.slice(2));
	} catch (error) {
		console.error(`fix-help-markdown: ${messageOf(error)}`);
		console.error(USAGE);
		return 2;
	}
	const files = listFiles(options);
	const runs: RunResult[] = [];
	for (const pattern of options.patterns) {
		runs.push(runPattern(pattern, files));
	}
	const computeFailures = runs.flatMap((run) => run.failures);
	if (computeFailures.length > 0) {
		for (const failure of computeFailures) {
			console.error(`fix-help-markdown: ${failure}`);
		}
		console.error(`fix-help-markdown: ${computeFailures.length} files could not be processed; nothing written.`);
		return 1;
	}
	if (options.verify) {
		const verifyFailures = await verifyRun(runs[0]);
		if (verifyFailures.length > 0) {
			for (const failure of verifyFailures) {
				console.error(`fix-help-markdown: ${failure}`);
			}
			console.error(`fix-help-markdown: ${verifyFailures.length} verification failures; nothing written.`);
			return 1;
		}
	}
	const expectations: Expectation[] = [];
	if (runs.length === 1) {
		expectations.push(...checkExpectations(runs[0], options));
	} else if (options.expectFiles !== null || options.expectLines !== null || options.expectTokens !== null) {
		console.error('fix-help-markdown: --expect-* needs exactly one --pattern');
		return 2;
	}
	const mismatches = expectations.filter((expectation) => expectation.expected !== expectation.actual);
	if (options.write) {
		if (mismatches.length > 0) {
			for (const mismatch of mismatches) {
				console.error(`fix-help-markdown: ${mismatch.label}: expected ${mismatch.expected}, got ${mismatch.actual}`);
			}
			console.error('fix-help-markdown: nothing written.');
			return 2;
		}
		for (const change of runs[0].changes) {
			try {
				writeFileSync(change.file.absolute, change.afterRaw);
			} catch (error) {
				console.error(`fix-help-markdown: ${change.file.key}: ${messageOf(error)}`);
				return 3;
			}
		}
	}
	if (options.json) {
		reportJson(runs, expectations);
	} else {
		reportHuman(runs, expectations, options);
	}
	if (mismatches.length > 0) {
		return 2;
	}
	return 0;
};

if (import.meta.main) {
	void main().then((code) => {
		process.exitCode = code;
	});
}
