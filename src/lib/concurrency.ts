/**
 * Run `worker` for every item, keeping at most `limit` calls in flight.
 *
 * Items are handed out in order from a shared cursor. The returned promise
 * rejects with the first error.
 */
export const mapConcurrent = async <T>(
	items: readonly T[],
	limit: number,
	worker: (item: T) => Promise<void>,
): Promise<void> => {
	let next = 0;
	const run = async (): Promise<void> => {
		while (next < items.length) {
			const item = items[next];
			next += 1;
			await worker(item);
		}
	};
	const runners: Promise<void>[] = [];
	const count = Math.min(limit, items.length);
	for (let index = 0; index < count; index += 1) {
		runners.push(run());
	}
	await Promise.all(runners);
};
