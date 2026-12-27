import { resolve } from 'node:path';
import { describeError } from '../src/lib/errors';
import { collectPages, runSync, SearchClient, type SyncOptions } from './lib/search-sync';

// Uploads the help pages that changed to the AI Search index the help MCP
// server searches. See "AI Search index" in docs/deployment.md.

const OUT_DIR = resolve(import.meta.dir, '../dist/web');
const USAGE = 'Usage: bun run sync:search [--dry-run] [--allow-bulk] [--limit <pages>]';

const parseArgs = (argv: readonly string[]): SyncOptions => {
	const options: SyncOptions = { dryRun: false, allowBulk: false, limit: null };
	for (let index = 0; index < argv.length; index++) {
		const arg = argv[index];
		if (arg === '--dry-run') {
			options.dryRun = true;
			continue;
		}
		if (arg === '--allow-bulk') {
			options.allowBulk = true;
			continue;
		}
		if (arg === '--limit') {
			index++;
			const value = Number(argv.at(index));
			if (!Number.isInteger(value) || value <= 0) {
				throw new Error(`--limit needs a positive number of pages.\n${USAGE}`);
			}
			options.limit = value;
			continue;
		}
		throw new Error(`Unknown argument: ${arg}\n${USAGE}`);
	}
	return options;
};

const requireEnv = (name: string): string => {
	const value = process.env[name];
	if (value === undefined || value === '') {
		throw new Error(`Set the environment variable ${name}.`);
	}
	return value;
};

const main = async (): Promise<void> => {
	const options = parseArgs(process.argv.slice(2));
	const client = new SearchClient({
		accountId: requireEnv('CLOUDFLARE_ACCOUNT_ID'),
		token: requireEnv('CLOUDFLARE_AI_SEARCH_API_TOKEN'),
	});
	const { pages, excluded } = await collectPages(OUT_DIR);
	console.log(`Built pages: ${pages.length} (${excluded} excluded)`);

	const { uploaded, deleted, failed } = await runSync({ client, pages, options, log: console.log });
	if (options.dryRun) {
		console.log('Dry run: nothing was changed.');
		return;
	}
	console.log(`Uploaded ${uploaded}, deleted ${deleted}, failed ${failed.length}.`);
	for (const failure of failed) {
		console.error(`sync-search: ${failure}`);
	}
	if (failed.length > 0) {
		process.exitCode = 1;
	}
};

try {
	await main();
} catch (error) {
	console.error(`sync-search: ${describeError(error)}`);
	process.exitCode = 1;
}
