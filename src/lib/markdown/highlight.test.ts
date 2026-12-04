import { describe, expect, test } from 'bun:test';
import { hastToHtml, type HastNode } from 'satteri';
import { highlightCodeBlocks } from './highlight';
import { hastTree } from './test-helpers';

const render = (markdown: string): string => {
	const tree = hastTree(markdown);
	highlightCodeBlocks(tree, 'en/guide/page.md');
	return hastToHtml(tree as unknown as HastNode);
};

describe('highlightCodeBlocks', () => {
	test('highlights a json fence with both themes', () => {
		const html = render('```json\n{"a":1}\n```\n');
		expect(html).toContain('class="shiki');
		expect(html).toContain('light-dark(');
	});

	test('leaves a fence without a language alone', () => {
		const html = render('```\nplain text\n```\n');
		expect(html).toContain('<pre><code>');
		expect(html).not.toContain('shiki');
	});

	test('leaves a language that is not loaded alone', () => {
		const html = render('```ruby\nputs "hi"\n```\n');
		expect(html).toContain('<pre><code class="language-ruby">');
		expect(html).not.toContain('shiki');
	});

	test('highlights a vbscript fence through the vb grammar', () => {
		const html = render('```vbscript\nDim x\n```\n');
		expect(html).toContain('class="shiki');
		expect(html).toBe(render('```vb\nDim x\n```\n'));
	});

	test('highlights a cpp fence', () => {
		const html = render('```cpp\nint main() { return 0; }\n```\n');
		expect(html).toContain('class="shiki');
	});

	test('highlights an html fence', () => {
		const html = render('```html\n<p>x</p>\n```\n');
		expect(html).toContain('class="shiki');
	});

	test('accepts plaintext fences', () => {
		const html = render('```text\n{{pro}}\n```\n');
		expect(html).toContain('<span class="line">');
		expect(html).toContain('{{pro}}');
	});

	test('does not add a line for the trailing newline', () => {
		const html = render('```javascript\nconst a = 1;\nconst b = 2;\nconst c = 3;\n```\n');
		expect(html.match(/<span class="line">/g)).toHaveLength(3);
	});

	test('resolves the js alias', () => {
		const aliased = render('```js\nconst x = 1;\n```\n');
		const canonical = render('```javascript\nconst x = 1;\n```\n');
		expect(aliased).toBe(canonical);
		expect(aliased).toContain('class="shiki');
	});
});
