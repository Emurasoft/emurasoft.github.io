import { LANGS } from '../src/lib/langs';
import { type MarkdownRule, scanMarkdownFormat } from '../src/lib/markdown/format';
import { getDocnames, helpPageFilePath } from '../src/lib/site';

interface Problem {
	file: string;
	line: number;
	column: number;
	rule: MarkdownRule;
	detail: string;
}

const plural = (count: number, singular: string): string => {
	if (count === 1) {
		return singular;
	}
	return `${singular}s`;
};

/** Every formatting problem in the Help Markdown, sorted by file, line, and column. */
export const findProblems = async (): Promise<Problem[]> => {
	const problems: Problem[] = [];
	for (const lang of LANGS) {
		for (const docname of getDocnames(lang).list) {
			const file = `${lang}/${docname}.md`;
			const text = await Bun.file(helpPageFilePath(lang, docname)).text();
			for (const problem of scanMarkdownFormat(text)) {
				problems.push({ file, ...problem });
			}
		}
	}
	return problems.toSorted((left, right) => {
		if (left.file !== right.file) {
			if (left.file < right.file) {
				return -1;
			}
			return 1;
		}
		return left.line - right.line || left.column - right.column;
	});
};

const main = async (): Promise<void> => {
	const problems = await findProblems();
	for (const problem of problems) {
		console.error(
			`check-markdown: ${problem.file}:${problem.line}:${problem.column}: ${problem.rule}: ${problem.detail}`,
		);
	}
	if (problems.length > 0) {
		const files = new Set(problems.map((problem) => problem.file)).size;
		console.error(
			`check-markdown: ${problems.length} ${plural(problems.length, 'problem')} in ${files} ${plural(files, 'file')}`,
		);
		process.exitCode = 1;
		return;
	}
	console.log('check-markdown: Help Markdown is consistent.');
};

if (import.meta.main) {
	void main();
}
