import { describe, expect, test } from 'bun:test';
import { type MarkdownProblem, type MarkdownRule, scanMarkdownFormat } from './format';

const problemsFor = (source: string, rule: MarkdownRule): MarkdownProblem[] => {
	return scanMarkdownFormat(source).filter((problem) => problem.rule === rule);
};

describe('line endings', () => {
	test('accepts CRLF input without a final-newline problem', () => {
		expect(problemsFor('# Title\r\n\r\nText\r\n', 'final-newline')).toEqual([]);
	});

	test('accepts CRLF input without a lone-cr problem', () => {
		expect(problemsFor('a\r\nb\r\n', 'lone-cr')).toEqual([]);
	});

	test('reports a carriage return that is not followed by a line feed', () => {
		const problems = problemsFor('a\rb\n', 'lone-cr');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(2);
	});
});

describe('final-newline', () => {
	test('reports a file that does not end with a newline', () => {
		const problems = problemsFor('abc', 'final-newline');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(4);
		expect(problems[0].detail).toBe('missing final newline');
	});

	test('accepts exactly one final newline', () => {
		expect(problemsFor('abc\n', 'final-newline')).toEqual([]);
	});

	test('reports one trailing blank line', () => {
		const problems = problemsFor('abc\n\n', 'final-newline');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(2);
		expect(problems[0].detail).toBe('trailing blank lines');
	});

	test('reports the first of several trailing blank lines', () => {
		const problems = problemsFor('abc\n\n\n', 'final-newline');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(2);
	});

	test('leaves an empty file alone', () => {
		expect(problemsFor('', 'final-newline')).toEqual([]);
	});
});

describe('trailing-space', () => {
	test('reports a single trailing space', () => {
		const problems = problemsFor('a \n', 'trailing-space');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(2);
	});

	test('accepts a line without trailing whitespace', () => {
		expect(problemsFor('a\n', 'trailing-space')).toEqual([]);
	});

	test('accepts the two-space hard break outside a fence', () => {
		expect(problemsFor('a  \n', 'trailing-space')).toEqual([]);
	});

	test('reports three trailing spaces outside a fence', () => {
		expect(problemsFor('a   \n', 'trailing-space')).toHaveLength(1);
	});

	test('reports trailing whitespace inside a fence', () => {
		const problems = problemsFor('```\nx  \n```\n', 'trailing-space');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(2);
		expect(problems[0].column).toBe(2);
	});

	test('reports a trailing tab', () => {
		expect(problemsFor('a\t\n', 'trailing-space')).toHaveLength(1);
	});

	test('reports a trailing non-breaking space as both a space and an invisible character', () => {
		const rules = scanMarkdownFormat('a \n').map((problem) => problem.rule);
		expect(rules).toContain('trailing-space');
		expect(rules).toContain('invisible-space');
	});
});

describe('blank-lines', () => {
	test('accepts one blank line between paragraphs', () => {
		expect(problemsFor('a\n\nb\n', 'blank-lines')).toEqual([]);
	});

	test('reports the second of two consecutive blank lines', () => {
		const problems = problemsFor('a\n\n\nb\n', 'blank-lines');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(3);
	});

	test('ignores blank lines inside a fence', () => {
		expect(problemsFor('```\n\n\n```\n', 'blank-lines')).toEqual([]);
	});

	test('treats whitespace-only lines as blank', () => {
		expect(problemsFor('a\n  \n\t\nb\n', 'blank-lines')).toHaveLength(1);
	});
});

describe('leading-tab', () => {
	test('reports a line that starts with a tab', () => {
		const problems = problemsFor('\t- item\n', 'leading-tab');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(1);
	});

	test('ignores a tab inside a fence', () => {
		expect(problemsFor('```\n\tcode\n```\n', 'leading-tab')).toEqual([]);
	});

	test('ignores a tab that follows spaces', () => {
		expect(problemsFor('  \t- item\n', 'leading-tab')).toEqual([]);
	});
});

describe('invisible-space', () => {
	test('reports a non-breaking space', () => {
		const problems = problemsFor('a b\n', 'invisible-space');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(2);
		expect(problems[0].detail).toBe('U+00A0');
	});

	test('reports a full-width space', () => {
		const problems = problemsFor('a　b\n', 'invisible-space');
		expect(problems).toHaveLength(1);
		expect(problems[0].detail).toBe('U+3000');
	});

	test('reports a zero-width space', () => {
		const problems = problemsFor('a​b\n', 'invisible-space');
		expect(problems).toHaveLength(1);
		expect(problems[0].detail).toBe('U+200B');
	});

	test('reports invisible spaces inside a fence', () => {
		expect(problemsFor('```\na b\n```\n', 'invisible-space')).toHaveLength(1);
	});

	test('reports each invisible character on a line', () => {
		const problems = problemsFor('a 　b\n', 'invisible-space');
		expect(problems.map((problem) => problem.column)).toEqual([2, 3]);
	});
});

describe('link-extension', () => {
	test('reports a plain relative link ending in .md', () => {
		const problems = problemsFor('[x](a.md)\n', 'link-extension');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(1);
		expect(problems[0].column).toBe(5);
	});

	test('reports a link with a fragment', () => {
		expect(problemsFor('[x](a.md#b)\n', 'link-extension')).toHaveLength(1);
	});

	test('reports a link with a query and fragment', () => {
		expect(problemsFor('[x](a.md?q=1#b)\n', 'link-extension')).toHaveLength(1);
	});

	test('reports an angle-bracket destination', () => {
		expect(problemsFor('[x](<a b.md>)\n', 'link-extension')).toHaveLength(1);
	});

	test('reports an image destination', () => {
		expect(problemsFor('![alt](a.md)\n', 'link-extension')).toHaveLength(1);
	});

	test('ignores uppercase .MD', () => {
		expect(problemsFor('[x](a.MD)\n', 'link-extension')).toEqual([]);
	});

	test('ignores an external link', () => {
		expect(problemsFor('[x](https://example.com/a.md)\n', 'link-extension')).toEqual([]);
	});

	test('ignores an anchor-only destination', () => {
		expect(problemsFor('[x](#a.md)\n', 'link-extension')).toEqual([]);
	});

	test('ignores an absolute destination', () => {
		expect(problemsFor('[x](/a.md)\n', 'link-extension')).toEqual([]);
	});

	test('ignores a link inside inline code', () => {
		expect(problemsFor('`[x](a.md)`\n', 'link-extension')).toEqual([]);
	});

	test('ignores a link inside a fence', () => {
		expect(problemsFor('```\n[x](a.md)\n```\n', 'link-extension')).toEqual([]);
	});
});

describe('table-pipes', () => {
	test('accepts a table whose rows match the header', () => {
		const source = '| a | b |\n| --- | --- |\n| 1 | 2 |\n';
		expect(problemsFor(source, 'table-pipes')).toEqual([]);
	});

	test('accepts rows that omit the optional trailing pipe', () => {
		const source = '| a | b |\n| --- | --- |\n1 | 2\n';
		expect(problemsFor(source, 'table-pipes')).toEqual([]);
	});

	test('reports a row with an extra cell', () => {
		const source = '| a | b |\n| --- | --- |\n| 1 | 2 | 3 |\n';
		const problems = problemsFor(source, 'table-pipes');
		expect(problems).toHaveLength(1);
		expect(problems[0].line).toBe(3);
	});

	test('counts an escaped pipe as cell text', () => {
		const source = '| a | b |\n| --- | --- |\n| 1 \\| 2 | 3 |\n';
		expect(problemsFor(source, 'table-pipes')).toEqual([]);
	});

	test('splits a cell at a pipe inside inline code, as GFM does', () => {
		const source = '| a | b |\n| --- | --- |\n| `x|y` | 2 |\n';
		expect(problemsFor(source, 'table-pipes')).toHaveLength(1);
	});

	test('reports a cell added after a trailing HTML comment', () => {
		const source = '| a | b |\n| --- | --- |\n| 1 | 2 | <!-- cspell:disable-line -->\n';
		expect(problemsFor(source, 'table-pipes')).toHaveLength(1);
	});

	test('ignores a table inside a fence', () => {
		const source = '```\n| a | b |\n| --- | --- |\n| 1 | 2 | 3 |\n```\n';
		expect(problemsFor(source, 'table-pipes')).toEqual([]);
	});
});
