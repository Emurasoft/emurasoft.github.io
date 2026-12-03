import { defineHastPlugin } from 'satteri';
import { createHelpContext } from './context';
import { transformHelpTree, type HelpHastTree } from './transform';

/**
 * Replace the whole document with the Help transform's HTML. Astro's later
 * image marker and heading plugins then see no elements to change.
 */
export const helpMarkdownPlugin = defineHastPlugin({
	name: 'help-markdown',
	options: { position: true },
	before(root, ctx) {
		const context = createHelpContext(ctx.fileURL);
		if (context === null) {
			return;
		}
		const tree = JSON.parse(JSON.stringify(root)) as HelpHastTree;
		ctx.replaceNode(root, {
			type: 'root',
			children: [{ type: 'raw', value: transformHelpTree(tree, context).html }],
		});
	},
});
