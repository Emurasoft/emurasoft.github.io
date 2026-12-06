import { type MarkdownRule, scanMarkdownFormat } from '../src/lib/markdown/format';
import { forEachHelpPage } from './lib/help-pages';
import { compareSourcePosition, plural, reportProblems } from './lib/report';

interface Problem {
	file: string;
	line: number;
	column: number;
	rule: MarkdownRule;
	detail: string;
}

/** Every formatting problem in the Help Markdown, sorted by file, line, and column. */
export const findProblems = async (): Promise<Problem[]> => {
	const problems: Problem[] = [];
	await forEachHelpPage(({ file, text }) => {
		for (const problem of scanMarkdownFormat(text)) {
			problems.push({ file, ...problem });
		}
	});
	return problems.toSorted(compareSourcePosition);
};

const main = async (): Promise<void> => {
	reportProblems({
		name: 'check-markdown',
		problems: await findProblems(),
		formatLine: (problem) => `${problem.file}:${problem.line}:${problem.column}: ${problem.rule}: ${problem.detail}`,
		formatSummary: (count, files) => `${count} ${plural(count, 'problem')} in ${files} ${plural(files, 'file')}`,
		success: 'Help Markdown is consistent.',
	});
};

if (import.meta.main) {
	void main();
}
