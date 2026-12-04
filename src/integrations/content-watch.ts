import { watch, type FSWatcher } from 'node:fs';
import { resolve } from 'node:path';
import type { AstroIntegration } from 'astro';
import type { ViteDevServer } from 'vite';
import { LANGS } from '../lib/langs';
import { clearSiteCache } from '../lib/site';

const DEBOUNCE_MS = 100;

/**
 * The site reads Help Markdown outside Vite's module graph, so Vite cannot
 * invalidate it. Watch the content roots with a handful of native directory
 * handles instead of one watcher per file, then clear the site cache and
 * reload the browser. Adding or deleting a file still needs a dev-server
 * restart because Astro caches the route list; edits reload in place.
 */
export const contentWatchIntegration = (): AstroIntegration => {
	return {
		name: 'help-content-watch',
		hooks: {
			'astro:config:setup': ({ command, updateConfig, logger }) => {
				if (command !== 'dev') {
					return;
				}
				const contentRoot = resolve(process.cwd(), 'src/content/help');
				updateConfig({
					vite: {
						plugins: [
							{
								name: 'help-content-watch',
								configureServer(server) {
									const watchers: FSWatcher[] = [];
									let timer: ReturnType<typeof setTimeout> | undefined;
									let warned = false;
									const reload = (): void => {
										if (timer !== undefined) {
											clearTimeout(timer);
										}
										timer = setTimeout(() => {
											timer = undefined;
											clearSiteCache();
											sendFullReload(server);
										}, DEBOUNCE_MS);
									};
									for (const lang of LANGS) {
										try {
											watchers.push(watch(resolve(contentRoot, lang), { recursive: true }, reload));
										} catch (error) {
											if (!warned) {
												warned = true;
												logger.warn(
													`Help content live reload is unavailable on this platform; restart the dev server after editing Markdown. (${String(error)})`,
												);
											}
										}
									}
									const close = (): void => {
										if (timer !== undefined) {
											clearTimeout(timer);
											timer = undefined;
										}
										for (const watcher of watchers) {
											watcher.close();
										}
									};
									server.httpServer?.once('close', close);
								},
							},
						],
					},
				});
			},
		},
	};
};

const sendFullReload = (server: ViteDevServer): void => {
	server.hot.send({ type: 'full-reload' });
};
