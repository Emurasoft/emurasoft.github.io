import { scanEmptyAltImages } from '../src/lib/markdown/alt-text';
import { forEachHelpPage } from './lib/help-pages';
import { compareSourcePosition, plural, reportProblems } from './lib/report';

interface Problem {
	file: string;
	line: number;
	src: string;
}

/** Every image with an empty alt that is not a decorative icon before its link. */
export const findProblems = async (): Promise<Problem[]> => {
	const problems: Problem[] = [];
	await forEachHelpPage(({ file, text }) => {
		for (const image of scanEmptyAltImages(text)) {
			if (!image.decorative) {
				problems.push({ file, line: image.line, src: image.src });
			}
		}
	});
	return problems.toSorted(compareSourcePosition);
};

const main = async (): Promise<void> => {
	reportProblems({
		name: 'check-alt-text',
		problems: await findProblems(),
		formatLine: (problem) => `${problem.file}:${problem.line}: image has no alt text: ${problem.src}`,
		formatSummary: (count, files) =>
			`${count} ${plural(count, 'image')} without alt text in ${files} ${plural(files, 'file')}`,
		success: 'every Markdown image has alt text.',
	});
};

if (import.meta.main) {
	void main();
}
