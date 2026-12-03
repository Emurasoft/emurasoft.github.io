import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
