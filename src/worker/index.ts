import { LEGACY_REDIRECTS } from './redirect-map';

const HELP_ORIGIN = 'https://help.emeditor.com';

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

/**
 * Keep same-origin targets on the host that served the request, so local and
 * preview deployments do not send the browser to production. External targets
 * stay absolute.
 */
const resolveTarget = (target: string, requestUrl: URL): string => {
	if (target.startsWith(`${HELP_ORIGIN}/`)) {
		return new URL(target.slice(HELP_ORIGIN.length), requestUrl).toString();
	}
	return target;
};

export default {
	async fetch(request: Request, env: Env): Promise<Response> {
		const url = new URL(request.url);
		if (!Object.hasOwn(LEGACY_REDIRECTS, url.pathname)) {
			return env.ASSETS.fetch(request);
		}
		const target = LEGACY_REDIRECTS[url.pathname];
		return Response.redirect(resolveTarget(target, url), 301);
	},
};
