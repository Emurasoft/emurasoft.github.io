#!/usr/bin/env bun
// Opens a Help page in the default browser, starting the Astro dev server when
// one is not already running. The server stays up for the next preview, and
// --stop stops only a server this skill started.
import { closeSync, existsSync, mkdirSync, openSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, extname, isAbsolute, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { servedHref } from '../../../../src/lib/help-url';
import { isLang, LANGS, type Lang } from '../../../../src/lib/langs';

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..');
const CONTENT_ROOT = join(REPO_ROOT, 'src', 'content', 'help');
const LANGUAGES = LANGS;
const DEFAULT_PORT = 4321;
// A reused server is identified by serving this page with the Help site's own
// canonical host, so another project's Astro on 4321 is not mistaken for ours.
const HEALTH_PATH = '/en/';
const HEALTH_MARKER = 'help.emeditor.com';
// The first request compiles every Help page, so a running server may take a
// few seconds before it answers.
const EXISTING_PROBE_TIMEOUT = 15_000;
const START_TIMEOUT = 60_000;
const STATE_DIR = join(tmpdir(), 'help-preview');
const STATE_FILE = join(STATE_DIR, 'state.json');
const START_LOG = join(STATE_DIR, 'start.log');
const LOCK_FILE = join(REPO_ROOT, '.astro', 'dev.json');
const DEV_LOG = join(REPO_ROOT, '.astro', 'dev.log');
const USAGE =
	'Preview takes a site path, a language and a path, a Help page file, or a full URL. Examples: preview, preview ja, preview /en/cmd/, preview ja /cmd/csv/, preview https://help.emeditor.com/ko/features/, preview --stop. A page file is a Markdown file under src/content/help, or a folder there containing index.md.';

type Language = Lang;

interface PreviewTarget {
	language: Language;
	pathname: string;
	search: string;
	hash: string;
}

interface ProbeResult {
	healthy: boolean;
	status: number | null;
}

interface LockData {
	pid: number;
	port: number;
	url: string;
}

interface StateData {
	pid: number;
	url: string;
	startedAt: string;
}

interface RunningServer {
	baseUrl: string;
	port: number;
	pid: number | null;
}

interface CommandResult {
	exitCode: number | null;
	output: string;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
	typeof value === 'object' && value !== null && !Array.isArray(value);

const errorMessage = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};

const printJson = (value: unknown): void => {
	console.log(JSON.stringify(value, null, 2));
};

const tail = (text: string, lineCount = 20): string => {
	const lines = text.split(/\r?\n/);
	return lines.slice(-lineCount).join('\n');
};

const languageFromPath = (pathname: string): Language | null => {
	for (const language of LANGUAGES) {
		if (pathname === `/${language}` || pathname.startsWith(`/${language}/`)) {
			return language;
		}
	}
	return null;
};

const normalizePath = (pathname: string): string => {
	if (pathname.startsWith('/')) {
		return pathname;
	}
	return `/${pathname}`;
};

/** Every route starts with a language code, so the prefix is added when missing. */
const applyLanguagePrefix = (pathname: string, language: Language): string => {
	const prefix = `/${language}`;
	if (pathname === prefix || pathname.startsWith(`${prefix}/`)) {
		return pathname;
	}
	if (pathname === '/') {
		return `${prefix}/`;
	}
	return `${prefix}${pathname}`;
};

const resolveUrl = (value: string): PreviewTarget => {
	let url: URL;
	try {
		url = new URL(value);
	} catch {
		throw new Error(USAGE);
	}
	if (url.protocol !== 'http:' && url.protocol !== 'https:') {
		throw new Error(USAGE);
	}
	const pathLanguage = languageFromPath(url.pathname);
	let language = pathLanguage;
	if (language === null) {
		language = 'en';
	}
	const pathname = applyLanguagePrefix(url.pathname, language);
	return { language, pathname, search: url.search, hash: url.hash };
};

const resolvePath = (value: string, language: Language | null): PreviewTarget => {
	// A dummy base lets the argument carry its own query and fragment.
	const url = new URL(value, `http://localhost:${DEFAULT_PORT}`);
	const pathLanguage = languageFromPath(url.pathname);
	let resolvedLanguage = language;
	if (resolvedLanguage === null) {
		resolvedLanguage = pathLanguage;
	}
	if (resolvedLanguage === null) {
		resolvedLanguage = 'en';
	}
	const pathname = applyLanguagePrefix(normalizePath(url.pathname), resolvedLanguage);
	return { language: resolvedLanguage, pathname, search: url.search, hash: url.hash };
};

const isMarkdownPath = (value: string): boolean => /\.mdx?$/i.test(value);

const isInside = (parent: string, child: string): boolean => {
	const path = relative(parent, child);
	return path !== '' && !path.startsWith('..') && !isAbsolute(path);
};

const pageFile = (candidate: string, value: string): string => {
	const file = statSync(candidate).isDirectory() ? join(candidate, 'index.md') : candidate;
	if (!existsSync(file)) {
		throw new Error(`The folder ${value} has no index.md, so it is not a page.`);
	}
	if (!isInside(CONTENT_ROOT, file) || !isMarkdownPath(file)) {
		throw new Error(
			`Preview derives a page URL only from a Markdown file under src/content/help. Pass the site path instead: ${value}`,
		);
	}
	return file;
};

const pathSegmentsOf = (file: string): string[] => {
	const relativePath = relative(CONTENT_ROOT, file);
	const withoutExtension = relativePath.slice(0, relativePath.length - extname(relativePath).length);
	return withoutExtension.split(/[\\/]/).filter((segment) => segment.length > 0);
};

const pageFileTarget = (value: string): PreviewTarget | null => {
	// From the repository root these resolve to the same path, so try it once.
	const candidates = new Set([resolve(process.cwd(), value), resolve(REPO_ROOT, value)]);
	for (const candidate of candidates) {
		if (!existsSync(candidate)) {
			continue;
		}
		const file = pageFile(candidate, value);
		const segments = pathSegmentsOf(file);
		const [language, ...rest] = segments;
		if (!isLang(language)) {
			throw new Error(`The first folder of a page file must be a language (${LANGUAGES.join(', ')}): ${value}`);
		}
		const docname = rest.join('/');
		return { language, pathname: servedHref(language, docname), search: '', hash: '' };
	}
	if (isMarkdownPath(value)) {
		throw new Error(`The page file was not found: ${value}`);
	}
	return null;
};

export const resolveTarget = (args: string[]): PreviewTarget => {
	if (args.length === 0) {
		return { language: 'en', pathname: '/en/', search: '', hash: '' };
	}
	if (args.length === 1) {
		const [argument] = args;
		if (argument.startsWith('http://') || argument.startsWith('https://')) {
			return resolveUrl(argument);
		}
		if (argument.includes('://')) {
			throw new Error(USAGE);
		}
		if (isLang(argument)) {
			return { language: argument, pathname: applyLanguagePrefix('/', argument), search: '', hash: '' };
		}
		const fromFile = pageFileTarget(argument);
		if (fromFile !== null) {
			return fromFile;
		}
		return resolvePath(argument, null);
	}
	if (args.length === 2) {
		const [language, path] = args;
		if (!isLang(language)) {
			throw new Error(USAGE);
		}
		if (pageFileTarget(path) !== null) {
			throw new Error(`A page file already names its language, so pass the file alone: ${path}`);
		}
		return resolvePath(path, language);
	}
	throw new Error(USAGE);
};

export const buildUrl = (base: string, target: PreviewTarget): string => {
	const url = new URL(target.pathname, base);
	url.search = target.search;
	url.hash = target.hash;
	return url.href;
};

const probeServer = async (base: string): Promise<ProbeResult> => {
	const url = new URL(HEALTH_PATH, base).href;
	try {
		const response = await fetch(url, {
			redirect: 'manual',
			signal: AbortSignal.timeout(EXISTING_PROBE_TIMEOUT),
		});
		if (response.status < 200 || response.status >= 400) {
			await response.body?.cancel();
			return { healthy: false, status: response.status };
		}
		const body = await response.text();
		return { healthy: body.includes(HEALTH_MARKER), status: response.status };
	} catch {
		return { healthy: false, status: null };
	}
};

const readJsonFile = (file: string): Record<string, unknown> | null => {
	try {
		const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'));
		if (!isRecord(parsed)) {
			return null;
		}
		return parsed;
	} catch {
		return null;
	}
};

const readLock = (): LockData | null => {
	const parsed = readJsonFile(LOCK_FILE);
	if (parsed === null) {
		return null;
	}
	const { pid, port, url } = parsed;
	if (typeof pid !== 'number' || typeof port !== 'number' || typeof url !== 'string') {
		return null;
	}
	return { pid, port, url };
};

const readState = (): StateData | null => {
	const parsed = readJsonFile(STATE_FILE);
	if (parsed === null) {
		return null;
	}
	const { pid, url, startedAt } = parsed;
	if (typeof pid !== 'number' || typeof url !== 'string' || typeof startedAt !== 'string') {
		return null;
	}
	return { pid, url, startedAt };
};

const writeState = (state: StateData): void => {
	mkdirSync(STATE_DIR, { recursive: true });
	writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
};

const removeState = (): void => {
	rmSync(STATE_FILE, { force: true });
};

/** The dev server this repository already has running, if any. */
const findRunningServer = async (): Promise<RunningServer | null> => {
	const lock = readLock();
	if (lock !== null) {
		const health = await probeServer(lock.url);
		if (health.healthy) {
			return { baseUrl: lock.url, port: lock.port, pid: lock.pid };
		}
	}
	const defaultBase = `http://localhost:${DEFAULT_PORT}`;
	if (lock !== null && lock.url === defaultBase) {
		return null;
	}
	const health = await probeServer(defaultBase);
	if (health.healthy) {
		return { baseUrl: defaultBase, port: DEFAULT_PORT, pid: null };
	}
	return null;
};

const killTree = (pid: number): void => {
	if (process.platform === 'win32') {
		Bun.spawnSync(['taskkill', '/PID', String(pid), '/T', '/F'], { stdout: 'ignore', stderr: 'ignore' });
		return;
	}
	process.kill(pid);
};

const runStart = async (): Promise<CommandResult> => {
	mkdirSync(STATE_DIR, { recursive: true });
	const logFd = openSync(START_LOG, 'w');
	// Astro waits for its own server to become ready and then records the real port
	// in the lock file, so a successful exit is the readiness signal.
	const child = Bun.spawn(['bun', 'run', 'dev', '--', '--background'], {
		cwd: REPO_ROOT,
		env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
		stdin: 'ignore',
		stdout: logFd,
		stderr: logFd,
	});
	let cancelTimeout: (() => void) | undefined;
	const timeout = new Promise<null>((resolveTimeout) => {
		const timer = setTimeout(() => {
			killTree(child.pid);
			resolveTimeout(null);
		}, START_TIMEOUT);
		cancelTimeout = () => {
			clearTimeout(timer);
		};
	});
	const exitCode = await Promise.race([child.exited, timeout]);
	cancelTimeout?.();
	closeSync(logFd);
	const output = readFileSync(START_LOG, 'utf8').trim();
	if (exitCode === null) {
		return { exitCode: null, output: `Timed out after ${START_TIMEOUT / 1000} seconds.\n${output}` };
	}
	return { exitCode, output };
};

const readDevLogTail = (): string => {
	try {
		return tail(readFileSync(DEV_LOG, 'utf8'));
	} catch {
		return '(no dev log)';
	}
};

const openInBrowser = async (url: string): Promise<void> => {
	const quoted = url.replaceAll("'", "''");
	const child = Bun.spawn(
		['powershell.exe', '-NoProfile', '-NonInteractive', '-Command', `Start-Process -FilePath '${quoted}'`],
		{
			cwd: REPO_ROOT,
			stdin: 'ignore',
			stdout: 'ignore',
			stderr: 'pipe',
		},
	);
	const stderr = await new Response(child.stderr).text();
	const exitCode = await child.exited;
	if (exitCode !== 0) {
		throw new Error(`PowerShell exited with code ${exitCode}.\n${stderr.trim()}`);
	}
};

const openPage = async (url: string): Promise<void> => {
	try {
		await openInBrowser(url);
	} catch (error) {
		throw new Error(
			`The page URL is ready but the browser did not open. Open it manually: ${url}\n${errorMessage(error)}`,
			{ cause: error },
		);
	}
};

const stopServer = (): void => {
	const state = readState();
	if (state === null) {
		printJson({ stopped: false, reason: 'No preview server was started by this skill.' });
		return;
	}
	const lock = readLock();
	if (lock === null || lock.pid !== state.pid) {
		removeState();
		printJson({
			stopped: false,
			reason: 'The running dev server was not started by preview. Use bun run astro dev stop if you want to stop it.',
		});
		return;
	}
	const result = Bun.spawnSync(['bun', 'run', 'astro', 'dev', 'stop'], {
		cwd: REPO_ROOT,
		env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
		stdin: 'ignore',
		stdout: 'pipe',
		stderr: 'pipe',
	});
	const output = `${result.stdout.toString()}${result.stderr.toString()}`.trim();
	if (result.exitCode !== 0) {
		throw new Error(`Stopping the dev server failed.\n${tail(output)}`);
	}
	removeState();
	printJson({ stopped: true, pid: state.pid });
};

const main = async (): Promise<void> => {
	const args = process.argv.slice(2);
	if (args.length === 1 && args[0] === '--stop') {
		stopServer();
		return;
	}
	if (args.includes('--stop')) {
		throw new Error(USAGE);
	}

	const target = resolveTarget(args);
	const existing = await findRunningServer();
	if (existing !== null) {
		const url = buildUrl(existing.baseUrl, target);
		await openPage(url);
		printJson({
			url,
			language: target.language,
			path: target.pathname,
			server: { started: false, port: existing.port, pid: existing.pid },
			opened: true,
		});
		return;
	}

	const previousLock = readLock();
	const start = await runStart();
	if (start.exitCode !== 0) {
		throw new Error(`The Astro dev server did not start.\n${start.output}\n\n${readDevLogTail()}`);
	}

	const lock = readLock();
	if (lock === null) {
		throw new Error(`Astro reported a running server but ${LOCK_FILE} could not be read.\n${start.output}`);
	}

	const started = previousLock === null || previousLock.pid !== lock.pid;
	if (started) {
		writeState({ pid: lock.pid, url: lock.url, startedAt: new Date().toISOString() });
	} else {
		removeState();
	}

	const url = buildUrl(lock.url, target);
	await openPage(url);
	printJson({
		url,
		language: target.language,
		path: target.pathname,
		server: { started, port: lock.port, pid: lock.pid },
		opened: true,
	});
};

if (import.meta.main) {
	try {
		await main();
	} catch (error) {
		printJson({ error: errorMessage(error) });
		process.exitCode = 1;
	}
}
