import { describeError } from '../src/lib/errors';

interface Check {
	script: string;
	args: string[];
}

interface CheckResult {
	script: string;
	stdout: string;
	stderr: string;
	ok: boolean;
}

/**
 * The post-build checks share no state, so they run at the same time.
 * check:alt-text reads the Markdown sources; the others read the finished
 * `dist/web`. The list order is the order the results are printed in, which
 * keeps the log layout stable.
 */
const CHECKS: Check[] = [
	{ script: 'check:output', args: [] },
	{ script: 'check:served-urls', args: ['dist/web'] },
	{ script: 'check:alt-text', args: [] },
	{ script: 'check:markdown', args: [] },
	{ script: 'check:links', args: ['dist/web'] },
];

const runCheck = async (check: Check): Promise<CheckResult> => {
	try {
		const child = Bun.spawn(['bun', 'run', check.script, ...check.args], {
			stdout: 'pipe',
			stderr: 'pipe',
		});
		// Both pipes must be drained before the exit code is awaited, or a full
		// pipe buffer stalls the child and the run never finishes.
		const [stdout, stderr, exitCode] = await Promise.all([
			new Response(child.stdout).text(),
			new Response(child.stderr).text(),
			child.exited,
		]);
		return { script: check.script, stdout, stderr, ok: exitCode === 0 };
	} catch (error) {
		const stderr = `check-all: ${check.script} could not start: ${describeError(error)}\n`;
		return { script: check.script, stdout: '', stderr, ok: false };
	}
};

const write = (text: string, stream: { write(chunk: string): unknown }): void => {
	if (text.length === 0) {
		return;
	}
	if (text.endsWith('\n')) {
		stream.write(text);
	} else {
		stream.write(`${text}\n`);
	}
};

const printResult = (result: CheckResult, grouped: boolean): void => {
	if (grouped) {
		console.log(`::group::${result.script}`);
	}
	write(result.stdout, process.stdout);
	write(result.stderr, process.stderr);
	if (grouped) {
		console.log('::endgroup::');
	}
};

const main = async (): Promise<void> => {
	const results = await Promise.all(CHECKS.map((check) => runCheck(check)));
	const grouped = process.env.GITHUB_ACTIONS === 'true';
	for (const result of results) {
		printResult(result, grouped);
	}
	const failed = results.filter((result) => !result.ok).length;
	if (failed > 0) {
		console.error(`check-all: ${failed} of ${CHECKS.length} checks failed`);
		process.exitCode = 1;
	}
};

void main();
