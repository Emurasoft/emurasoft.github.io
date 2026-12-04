import { resolve } from 'node:path';
import { verifyFixture } from './baseline/verify';

const ROOT = resolve(import.meta.dir, '..');
const FIXTURE = `${ROOT}/tests/fixtures/baseline`;

const main = async (): Promise<void> => {
	try {
		await verifyFixture(FIXTURE);
		console.log('baseline: verified');
	} catch (error) {
		console.error(`baseline: ${(error as Error).message}`);
		process.exitCode = 1;
	}
};

void main();
