/**
 * Runs a JSON plan of browser checks against the Astro dev site.
 *
 * Usage: bun .claude/skills/playwright-check/scripts/probe.ts <plan.json>
 *
 * The skill owns a dev server on port 4330: it is reused when already running
 * and started in the repository root otherwise. Results, console errors, and
 * failed requests are printed as one JSON object on stdout so the caller can
 * read them without parsing prose.
 */

import { closeSync, openSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Locator, type Page } from 'playwright';

/*
 * The skill measures its own dev server on a fixed port rather than borrowing
 * the one on 4321. --ignore-lock lets it start beside the `bun run dev` a
 * developer keeps open in a browser, and the fixed port lets later runs find
 * the same server. 4330 is far enough from 4321 that another project's Astro,
 * which increments from 4321, will not claim it.
 */
const SERVER_PORT = 4330;
const DEFAULT_BASE_URL = `http://127.0.0.1:${SERVER_PORT}`;
const STATE_DIR = path.join(os.tmpdir(), 'playwright-check');
const PID_FILE = path.join(STATE_DIR, 'dev-server.pid');
const DEFAULT_VIEWPORT = { width: 1440, height: 900 };
const DEFAULT_LIMIT = 10;
const MAX_MESSAGES = 50;
const SERVER_START_TIMEOUT = 120_000;
const SERVER_RECOVERY_TIMEOUT = 10_000;
const UNHEALTHY_STATUS = 500;
const SCREENSHOT_DIR = path.join(STATE_DIR, 'screenshots');
const REHOVER_TIMEOUT = 5_000;

interface Viewport {
	width: number;
	height: number;
}

interface Box {
	x: number;
	y: number;
	width: number;
	height: number;
}

/** What a read action found: how many elements matched, and data for the shown ones. */
interface Collected<T> {
	matches: number;
	/** Present only when visibleOnly filtered the matches. */
	visibleMatches?: number;
	values: T[];
}

type Action =
	| { type: 'measure'; selector: string; limit?: number }
	| { type: 'styles'; selector: string; properties: string[]; pseudo?: string; limit?: number }
	| { type: 'text'; selector: string; mode?: 'innerText' | 'textContent'; visibleOnly?: boolean; limit?: number }
	| {
			type: 'html';
			selector: string;
			mode?: 'inner' | 'outer';
			maxLength?: number;
			visibleOnly?: boolean;
			limit?: number;
	  }
	| { type: 'attr'; selector: string; names: string[]; visibleOnly?: boolean; limit?: number }
	| { type: 'count'; selector: string }
	| { type: 'exists'; selector: string }
	| { type: 'aria'; selector: string; limit?: number }
	| { type: 'eval'; expression: string }
	| { type: 'click'; selector: string; index?: number }
	| { type: 'hover'; selector: string; index?: number }
	| { type: 'focus'; selector: string; index?: number }
	| { type: 'press'; key: string }
	| { type: 'wait'; ms?: number; selector?: string; state?: 'attached' | 'visible' | 'hidden'; timeout?: number }
	| { type: 'goto'; url: string }
	| { type: 'viewport'; width: number; height: number }
	| { type: 'screenshot'; path?: string; selector?: string; fullPage?: boolean };

interface Plan {
	url?: string;
	baseUrl?: string;
	viewport?: Viewport;
	deviceScaleFactor?: number;
	colorScheme?: 'light' | 'dark';
	reducedMotion?: 'reduce' | 'no-preference';
	waitUntil?: 'load' | 'domcontentloaded' | 'networkidle';
	console?: 'none' | 'errors' | 'all';
	actions: Action[];
}

interface ServerInfo {
	baseUrl: string;
	started: boolean;
	logFile?: string;
	status?: number | null;
}

interface Context {
	baseUrl: string;
	waitUntil: 'load' | 'domcontentloaded' | 'networkidle';
}

interface ConsoleEntry {
	type: string;
	text: string;
}

interface PageErrorEntry {
	name: string;
	message: string;
}

interface FailedRequestEntry {
	url: string;
	failure: string;
}

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');

const round = (value: number): number => {
	return Math.round(value * 100) / 100;
};

const printJson = (value: unknown): void => {
	console.log(JSON.stringify(value, null, 2));
};

const isSameViewport = (left: Viewport, right: Viewport): boolean => {
	return left.width === right.width && left.height === right.height;
};

const roundBox = (box: Box): Box => {
	return {
		x: round(box.x),
		y: round(box.y),
		width: round(box.width),
		height: round(box.height),
	};
};

const truncate = (value: string, maxLength: number): string => {
	if (value.length <= maxLength) {
		return value;
	}
	return `${value.slice(0, maxLength)}…`;
};

interface ServerProbe {
	listening: boolean;
	status: number | null;
}

/*
 * Any HTTP answer means a server is listening. A status of 500 or more means it
 * is running but failing, which is a different situation from "nothing is
 * there": starting a second dev server in that case only trips Astro's lock.
 */
const probeServer = async (baseUrl: string): Promise<ServerProbe> => {
	try {
		const response = await fetch(baseUrl, { signal: AbortSignal.timeout(2000) });
		// Only the status matters; release the connection instead of streaming a page.
		await response.body?.cancel();
		return { listening: true, status: response.status };
	} catch {
		return { listening: false, status: null };
	}
};

const isHealthy = (probe: ServerProbe): boolean => {
	return probe.listening && probe.status !== null && probe.status < UNHEALTHY_STATUS;
};

const waitForHealthy = async (baseUrl: string, timeoutMs: number): Promise<ServerProbe> => {
	const deadline = Date.now() + timeoutMs;
	let probe = await probeServer(baseUrl);
	while (Date.now() < deadline && !isHealthy(probe)) {
		await Bun.sleep(500);
		probe = await probeServer(baseUrl);
	}
	return probe;
};

const readLogTail = async (logFile: string): Promise<string> => {
	try {
		const content = await readFile(logFile, 'utf8');
		return content.slice(-2000);
	} catch {
		return '';
	}
};

const describeStartFailure = (tail: string): string => {
	if (tail.includes('Another astro dev server is already running')) {
		return `Astro refused to start because another dev server already holds the lock. Stop it with "bun run astro dev stop", or set "baseUrl" in the plan to the server that is running.\n${tail}`;
	}
	return `The dev server exited before it was ready.\n${tail}`;
};

const ensureServer = async (baseUrl: string): Promise<ServerInfo> => {
	const existing = await probeServer(baseUrl);
	if (existing.listening) {
		if (isHealthy(existing)) {
			return { baseUrl, started: false, status: existing.status };
		}
		// Something is listening but the page is erroring, usually while Astro
		// rebuilds after an edit. Wait for it to recover rather than starting a
		// second dev server, which Astro refuses to run.
		const recovered = await waitForHealthy(baseUrl, SERVER_RECOVERY_TIMEOUT);
		if (isHealthy(recovered)) {
			return { baseUrl, started: false, status: recovered.status };
		}
		throw new Error(
			`A server is listening at ${baseUrl} but answers with HTTP ${String(recovered.status)}. Fix the page error and run the plan again; "bun run astro dev stop" stops the server.`,
		);
	}

	await mkdir(STATE_DIR, { recursive: true });
	const logFile = path.join(STATE_DIR, 'dev-server.log');
	const logFd = openSync(logFile, 'a');

	// --ignore-lock keeps this server from colliding with the developer's one on
	// 4321, which --force would instead stop. The dev toolbar is disabled in the
	// site config, so its audits cannot log errors that do not come from site code.
	console.error(`Starting the Astro dev server on port ${SERVER_PORT} (log: ${logFile})`);
	const child = Bun.spawn(
		['bun', 'run', 'dev', '--', '--port', String(SERVER_PORT), '--host', '127.0.0.1', '--ignore-lock'],
		{
			cwd: repoRoot,
			env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1' },
			stdin: 'ignore',
			stdout: logFd,
			stderr: logFd,
			detached: true,
		},
	);
	// The child holds its own copy of the descriptor; the parent no longer needs it.
	closeSync(logFd);
	child.unref();
	await writeFile(PID_FILE, String(child.pid));

	const deadline = Date.now() + SERVER_START_TIMEOUT;
	while (Date.now() < deadline) {
		const probe = await probeServer(baseUrl);
		if (isHealthy(probe)) {
			return { baseUrl, started: true, logFile, status: probe.status };
		}
		if (child.exitCode !== null) {
			throw new Error(describeStartFailure(await readLogTail(logFile)));
		}
		await Bun.sleep(500);
	}

	const tail = await readLogTail(logFile);
	throw new Error(`The dev server did not become ready at ${baseUrl}.\n${tail}`);
};

const readPidFile = async (): Promise<number | null> => {
	try {
		const pid = Number.parseInt((await readFile(PID_FILE, 'utf8')).trim(), 10);
		if (Number.isInteger(pid) && pid > 0) {
			return pid;
		}
		return null;
	} catch {
		return null;
	}
};

const isRunning = (pid: number): boolean => {
	try {
		process.kill(pid, 0);
		return true;
	} catch {
		return false;
	}
};

const killTree = (pid: number): void => {
	// Astro runs as a child of the process started here, so the whole tree has
	// to go or the port stays bound.
	if (process.platform === 'win32') {
		Bun.spawnSync(['taskkill', '/PID', String(pid), '/T', '/F'], { stdout: 'ignore', stderr: 'ignore' });
		return;
	}
	process.kill(pid);
};

/*
 * Stop is the only way to stop this server. Because it started with
 * --ignore-lock, `bun run astro dev stop` would stop the developer's server
 * instead.
 */
const stopServer = async (): Promise<void> => {
	const probe = await probeServer(DEFAULT_BASE_URL);
	if (!probe.listening) {
		printJson({ stopped: false, reason: `Nothing is listening on port ${SERVER_PORT}.` });
		return;
	}
	const pid = await readPidFile();
	if (pid === null || !isRunning(pid)) {
		printJson({
			stopped: false,
			reason: `Port ${SERVER_PORT} is in use, but this skill has no record of starting that process. Stop it yourself.`,
		});
		return;
	}
	killTree(pid);
	await rm(PID_FILE, { force: true });
	printJson({ stopped: true, pid, port: SERVER_PORT });
};

/** The selector's matches, and which of them a read action should look at. */
interface Selection {
	matches: number;
	/** Non-null only when the action asked for visible elements. */
	visibleMatches: number | null;
	indices: number[];
}

/*
 * Hidden elements still match a CSS selector, so a collapsed submenu reads as
 * if its links were on screen. visibleOnly skips the elements the browser is
 * not showing, and the result reports both counts, because a selector that
 * matched several hidden elements is itself worth knowing about.
 */
const selectElements = async (locator: Locator, limit: number, visibleOnly: boolean): Promise<Selection> => {
	const matches = await locator.count();
	if (!visibleOnly) {
		const shown = Math.min(matches, limit);
		return { matches, visibleMatches: null, indices: Array.from({ length: shown }, (_, index) => index) };
	}
	if (matches === 0) {
		return { matches, visibleMatches: 0, indices: [] };
	}
	// One in-page pass instead of a round trip per element. This mirrors
	// Playwright's isVisible: a non-empty box and no visibility:hidden ancestor.
	const visibility = await locator.evaluateAll((elements) =>
		elements.map((element) => {
			const box = element.getBoundingClientRect();
			const style = getComputedStyle(element);
			return box.width > 0 && box.height > 0 && style.visibility !== 'hidden';
		}),
	);
	const indices: number[] = [];
	let visibleMatches = 0;
	for (const [index, visible] of visibility.entries()) {
		if (!visible) {
			continue;
		}
		visibleMatches += 1;
		if (indices.length < limit) {
			indices.push(index);
		}
	}
	return { matches, visibleMatches, indices };
};

const collectSelected = async <T>(
	locator: Locator,
	limit: number,
	visibleOnly: boolean,
	map: (item: Locator) => Promise<T>,
): Promise<Collected<T>> => {
	const selection = await selectElements(locator, limit, visibleOnly);
	// Reads do not depend on each other, so gather them together rather than one
	// browser round trip at a time. Promise.all keeps the selector's order.
	const values = await Promise.all(selection.indices.map((index) => map(locator.nth(index))));
	if (selection.visibleMatches === null) {
		return { matches: selection.matches, values };
	}
	return { matches: selection.matches, visibleMatches: selection.visibleMatches, values };
};

interface ElementInfo {
	visible: boolean;
	box: Box | null;
}

const describeElements = async (
	locator: Locator,
	limit: number,
): Promise<{ matches: number; elements: ElementInfo[] }> => {
	const { matches, values } = await collectSelected(locator, limit, false, async (item) => {
		const visible = await item.isVisible();
		const box = await item.boundingBox();
		if (box === null) {
			return { visible, box: null };
		}
		return { visible, box: roundBox(box) };
	});
	return { matches, elements: values };
};

const collectStyles = (
	locator: Locator,
	limit: number,
	properties: string[],
	pseudo: string | undefined,
): Promise<Collected<Record<string, string>>> => {
	return collectSelected(locator, limit, false, (item) =>
		item.evaluate(
			(element, options) => {
				const style = getComputedStyle(element, options.pseudo);
				const result: Record<string, string> = {};
				for (const property of options.properties) {
					result[property] = style.getPropertyValue(property);
				}
				return result;
			},
			{ properties, pseudo },
		),
	);
};

const collectText = (
	locator: Locator,
	limit: number,
	mode: 'innerText' | 'textContent',
	visibleOnly: boolean,
): Promise<Collected<string>> => {
	return collectSelected(locator, limit, visibleOnly, async (item) => {
		const value: string = await item.evaluate((element, textMode) => {
			if (textMode === 'innerText') {
				return (element as HTMLElement).innerText;
			}
			return element.textContent;
		}, mode);
		return value.trim();
	});
};

const collectHtml = (
	locator: Locator,
	limit: number,
	mode: 'inner' | 'outer',
	maxLength: number,
	visibleOnly: boolean,
): Promise<Collected<string>> => {
	return collectSelected(locator, limit, visibleOnly, async (item) => {
		const value: string = await item.evaluate((element, htmlMode) => {
			if (htmlMode === 'outer') {
				return element.outerHTML;
			}
			return element.innerHTML;
		}, mode);
		return truncate(value, maxLength);
	});
};

const collectAttributes = (
	locator: Locator,
	limit: number,
	names: string[],
	visibleOnly: boolean,
): Promise<Collected<Record<string, string | null>>> => {
	return collectSelected(locator, limit, visibleOnly, async (item) => {
		const entry: Record<string, string | null> = {};
		for (const name of names) {
			entry[name] = await item.getAttribute(name);
		}
		return entry;
	});
};

const collectAria = (locator: Locator, limit: number): Promise<Collected<string>> => {
	return collectSelected(locator, limit, false, (item) => item.ariaSnapshot());
};

const defaultScreenshotPath = (): string => {
	const stamp = new Date().toISOString().replaceAll(/[:.]/g, '-');
	return path.join(SCREENSHOT_DIR, `shot-${stamp}.png`);
};

type InteractionAction = Extract<Action, { type: 'click' | 'hover' | 'focus' | 'press' | 'wait' | 'goto' }>;

/** What an earlier action left behind for a later one to depend on. */
interface RunState {
	/**
	 * The element the pointer was last moved onto. Playwright keeps the mouse at
	 * fixed coordinates when the viewport changes, so the pointer would otherwise
	 * end up over whatever moved under it.
	 */
	pointer: { selector: string; index: number } | null;
}

const runInteraction = async (
	page: Page,
	action: InteractionAction,
	state: RunState,
	context: Context,
): Promise<Record<string, unknown>> => {
	switch (action.type) {
		case 'click': {
			const index = action.index ?? 0;
			await page.locator(action.selector).nth(index).click();
			// Clicking moves the mouse onto the element, so the pointer now rests there.
			state.pointer = { selector: action.selector, index };
			return { selector: action.selector, clicked: true };
		}
		case 'hover': {
			const index = action.index ?? 0;
			await page.locator(action.selector).nth(index).hover();
			state.pointer = { selector: action.selector, index };
			return { selector: action.selector, hovered: true };
		}
		case 'focus': {
			await page
				.locator(action.selector)
				.nth(action.index ?? 0)
				.focus();
			return { selector: action.selector, focused: true };
		}
		case 'press': {
			await page.keyboard.press(action.key);
			return { key: action.key };
		}
		case 'wait': {
			if (action.selector !== undefined) {
				const waitState = action.state ?? 'visible';
				await page
					.locator(action.selector)
					.first()
					.waitFor({
						state: waitState,
						timeout: action.timeout ?? 30_000,
					});
				return { selector: action.selector, state: waitState };
			}
			const ms = action.ms ?? 500;
			await page.waitForTimeout(ms);
			return { ms };
		}
		case 'goto': {
			const target = new URL(action.url, context.baseUrl);
			await page.goto(target.href, { waitUntil: context.waitUntil, timeout: 60_000 });
			// A new document has no relation to the element the pointer was on.
			state.pointer = null;
			return { url: page.url() };
		}
	}
};

const runScreenshot = async (
	page: Page,
	action: Extract<Action, { type: 'screenshot' }>,
): Promise<Record<string, unknown>> => {
	const outputPath = action.path ?? defaultScreenshotPath();
	await mkdir(path.dirname(outputPath), { recursive: true });
	if (action.selector !== undefined) {
		const locator = page.locator(action.selector).first();
		const box = await locator.boundingBox();
		await locator.screenshot({ path: outputPath });
		let rounded: Box | null = null;
		if (box !== null) {
			rounded = roundBox(box);
		}
		return {
			path: path.resolve(outputPath),
			selector: action.selector,
			box: rounded,
		};
	}
	await page.screenshot({ path: outputPath, fullPage: action.fullPage ?? false });
	return { path: path.resolve(outputPath) };
};

type ReadAction = Extract<
	Action,
	{ type: 'measure' | 'styles' | 'text' | 'html' | 'attr' | 'count' | 'exists' | 'aria' }
>;

const runRead = async (page: Page, action: ReadAction, limit: number): Promise<Record<string, unknown>> => {
	switch (action.type) {
		case 'measure': {
			const result = await describeElements(page.locator(action.selector), limit);
			return { selector: action.selector, ...result };
		}
		case 'styles': {
			const collected = await collectStyles(page.locator(action.selector), limit, action.properties, action.pseudo);
			return { selector: action.selector, properties: action.properties, ...collected };
		}
		case 'text': {
			const collected = await collectText(
				page.locator(action.selector),
				limit,
				action.mode ?? 'innerText',
				action.visibleOnly ?? false,
			);
			return { selector: action.selector, ...collected };
		}
		case 'html': {
			const collected = await collectHtml(
				page.locator(action.selector),
				limit,
				action.mode ?? 'inner',
				action.maxLength ?? 4000,
				action.visibleOnly ?? false,
			);
			return { selector: action.selector, ...collected };
		}
		case 'attr': {
			const collected = await collectAttributes(
				page.locator(action.selector),
				limit,
				action.names,
				action.visibleOnly ?? false,
			);
			return { selector: action.selector, names: action.names, ...collected };
		}
		case 'count': {
			const count = await page.locator(action.selector).count();
			return { selector: action.selector, count };
		}
		case 'exists': {
			const count = await page.locator(action.selector).count();
			return { selector: action.selector, exists: count > 0 };
		}
		case 'aria': {
			const collected = await collectAria(page.locator(action.selector), limit);
			return { selector: action.selector, ...collected };
		}
	}
};

/*
 * An empty result is ambiguous on its own: a mistyped selector and an element
 * that is genuinely absent look identical. Say which one the caller is looking
 * at, because deciding whether an element exists is usually the point of the run.
 */
const withMatchNote = (result: Record<string, unknown>): Record<string, unknown> => {
	const matched = result.matches;
	if (typeof matched === 'number' && matched === 0) {
		return { ...result, note: 'No element matched; check the selector before concluding it is absent.' };
	}
	if (result.visibleMatches === 0) {
		const noun = matched === 1 ? 'element' : 'elements';
		return {
			...result,
			note: `${String(matched)} ${noun} matched, but none are visible; the selector may point at collapsed or hidden content.`,
		};
	}
	return result;
};

const runAction = async (
	page: Page,
	action: Action,
	state: RunState,
	context: Context,
): Promise<Record<string, unknown>> => {
	let limit = DEFAULT_LIMIT;
	if ('limit' in action && action.limit !== undefined) {
		limit = action.limit;
	}

	switch (action.type) {
		case 'measure':
		case 'styles':
		case 'text':
		case 'html':
		case 'attr':
		case 'count':
		case 'exists':
		case 'aria':
			return withMatchNote(await runRead(page, action, limit));
		case 'eval': {
			const value: unknown = await page.evaluate(action.expression);
			// The expression is echoed only on failure, so a plan that runs the same
			// expression several times does not repeat it several times in the output.
			return { value };
		}
		case 'viewport': {
			await page.setViewportSize({ width: action.width, height: action.height });
			const result: Record<string, unknown> = { viewport: { width: action.width, height: action.height } };
			// The mouse stays at the same screen coordinates, which no longer sit on
			// the element that was hovered or clicked. Move it back so the next read
			// sees the state the plan asked for.
			if (state.pointer !== null) {
				const pointer = state.pointer;
				const target = page.locator(pointer.selector).nth(pointer.index);
				if (await target.isVisible()) {
					try {
						await target.hover({ timeout: REHOVER_TIMEOUT });
						result.rehovered = pointer;
					} catch (error) {
						state.pointer = null;
						result.rehoverFailed = `The pointer target could not be hovered after the resize: ${summarizeError(error)}`;
					}
				} else {
					state.pointer = null;
					result.rehoverFailed = `The pointer target is not visible at ${String(action.width)}×${String(action.height)}, so the pointer was not restored.`;
				}
			}
			return result;
		}
		case 'click':
		case 'hover':
		case 'focus':
		case 'press':
		case 'wait':
		case 'goto':
			return runInteraction(page, action, state, context);
		case 'screenshot':
			return runScreenshot(page, action);
		default: {
			throw new Error(`Unsupported action: ${JSON.stringify(action)}`);
		}
	}
};

const attachListeners = (
	page: Page,
	consoleMode: 'none' | 'errors' | 'all',
	messages: ConsoleEntry[],
	errors: PageErrorEntry[],
	failedRequests: FailedRequestEntry[],
): void => {
	page.on('console', (message) => {
		if (consoleMode === 'none' || messages.length >= MAX_MESSAGES) {
			return;
		}
		const type = message.type();
		if (consoleMode === 'errors' && type !== 'error') {
			return;
		}
		messages.push({ type, text: truncate(message.text(), 2000) });
	});
	page.on('pageerror', (error) => {
		if (errors.length >= MAX_MESSAGES) {
			return;
		}
		errors.push({ name: error.name, message: truncate(error.message, 2000) });
	});
	page.on('requestfailed', (request) => {
		if (failedRequests.length >= MAX_MESSAGES) {
			return;
		}
		const failure = request.failure();
		failedRequests.push({
			url: request.url(),
			failure: failure === null ? 'unknown' : failure.errorText,
		});
	});
};

const printUsage = (): void => {
	console.error(`Usage: bun .claude/skills/playwright-check/scripts/probe.ts <plan.json>
       bun .claude/skills/playwright-check/scripts/probe.ts --stop

The plan is a JSON object:
{
  "url": "/en/cmd/",                  // optional, resolved against baseUrl
  "baseUrl": "http://localhost:4321", // optional
  "viewport": { "width": 1440, "height": 900 },
  "deviceScaleFactor": 1,
  "colorScheme": "light",             // light | dark
  "reducedMotion": "no-preference",   // reduce | no-preference
  "waitUntil": "load",                // load | domcontentloaded | networkidle
  "console": "errors",                // none | errors | all
  "actions": [
    { "type": "measure", "selector": "#top_nav" },
    { "type": "styles", "selector": "#searchbox input", "properties": ["height", "border-color"] },
    { "type": "viewport", "width": 375, "height": 800 }
  ]
}

Actions: measure, styles, text, html, attr, count, exists, aria, eval,
viewport, click, hover, focus, press, wait, goto, screenshot.

text, html, and attr accept "visibleOnly": true, which skips elements the
browser is not showing and reports visibleMatches beside matches.

Scope text and html to the smallest element that holds the answer; whole-page
output can run to hundreds of kilobytes.

The skill measures its own dev server on port 4330, beside any server on 4321.
Stop it with --stop.

Results are printed as JSON on stdout; diagnostics go to stderr.`);
};

const errorMessage = (error: unknown): string => {
	if (error instanceof Error) {
		return error.message;
	}
	return String(error);
};

/*
 * Playwright error messages carry a multi-line, ANSI-coloured call log. A
 * restored-pointer failure is a footnote to the viewport action, not the
 * failure the caller is reading the plan for, so keep its first line only.
 */
const summarizeError = (error: unknown): string => {
	return truncate(errorMessage(error).split('\n', 1)[0].trim(), 200);
};

const runPlan = async (planPath: string): Promise<void> => {
	const plan = JSON.parse(await readFile(planPath, 'utf8')) as Plan;
	if (!Array.isArray(plan.actions)) {
		throw new Error('The plan must include an "actions" array.');
	}

	const baseUrl = plan.baseUrl ?? DEFAULT_BASE_URL;
	const waitUntil = plan.waitUntil ?? 'load';
	const server = await ensureServer(baseUrl);
	const context: Context = { baseUrl, waitUntil };

	const browser = await chromium.launch();

	try {
		const initialViewport: Viewport = plan.viewport ?? DEFAULT_VIEWPORT;
		const page = await browser.newPage({
			viewport: initialViewport,
			deviceScaleFactor: plan.deviceScaleFactor ?? 1,
			colorScheme: plan.colorScheme ?? 'light',
			reducedMotion: plan.reducedMotion ?? 'no-preference',
		});
		const messages: ConsoleEntry[] = [];
		const pageErrors: PageErrorEntry[] = [];
		const failedRequests: FailedRequestEntry[] = [];
		attachListeners(page, plan.console ?? 'errors', messages, pageErrors, failedRequests);

		await page.goto(new URL(plan.url ?? '/', baseUrl).href, { waitUntil, timeout: 60_000 });

		const state: RunState = { pointer: null };
		const results: Record<string, unknown>[] = [];
		for (const [index, action] of plan.actions.entries()) {
			try {
				const detail = await runAction(page, action, state, context);
				results.push({ index, type: action.type, ...detail });
			} catch (error) {
				const failure: Record<string, unknown> = { index, type: action.type };
				if (action.type === 'eval') {
					// The only identifying data a failed eval has is its expression.
					failure.expression = action.expression;
				}
				failure.error = errorMessage(error);
				results.push(failure);
			}
		}

		const finalViewport = page.viewportSize();
		const pageInfo: Record<string, unknown> = {
			url: page.url(),
			title: await page.title(),
			// The size the page loaded at, so it matches the plan rather than the
			// last viewport action the plan ran.
			viewport: initialViewport,
		};
		if (finalViewport !== null && !isSameViewport(finalViewport, initialViewport)) {
			pageInfo.finalViewport = finalViewport;
		}

		const output = {
			server,
			page: pageInfo,
			results,
			consoleMessages: messages,
			pageErrors,
			failedRequests,
		};
		printJson(output);
	} finally {
		await browser.close();
	}
};

const main = async (): Promise<void> => {
	try {
		if (process.argv.includes('--stop')) {
			await stopServer();
			return;
		}
		const planPath = process.argv[2];
		if (planPath === undefined || planPath.startsWith('--')) {
			printUsage();
			process.exitCode = 1;
			return;
		}
		await runPlan(planPath);
	} catch (error) {
		// The caller reads JSON on stdout, so a failure has to be JSON as well.
		printJson({ error: errorMessage(error) });
		process.exitCode = 1;
	}
};

await main();
