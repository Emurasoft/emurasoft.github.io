import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Pages render their Markdown through `src/lib/markdown/render.ts`. This
// collection supplies typed content data and the dev watcher's reloads; its
// deferred render modules are not bundled because no page imports
// `astro:content`.
const help = defineCollection({
	loader: glob({
		pattern: '**/*.md',
		base: './src/content/help',
		generateId: ({ entry }) => entry.replaceAll('\\', '/').replace(/\.md$/, ''),
		deferRender: true,
		retainBody: false,
	}),
	schema: z.object({ orphan: z.boolean().optional() }),
});

export const collections = { help };
