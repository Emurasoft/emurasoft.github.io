import { acceptLanguageTarget } from '../lib/root-redirect';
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
		// Send the root to the Help language the browser asks for. A temporary
		// redirect with Vary keeps the choice out of caches and lets a visitor
		// who changes their language preference get the new choice.
		if (url.pathname === '/' && (request.method === 'GET' || request.method === 'HEAD')) {
			const target = acceptLanguageTarget(request.headers.get('accept-language'));
			return new Response(null, {
				status: 302,
				headers: {
					Location: new URL(target, url).toString(),
					Vary: 'Accept-Language',
				},
			});
		}
		if (!Object.hasOwn(LEGACY_REDIRECTS, url.pathname)) {
			return env.ASSETS.fetch(request);
		}
		const target = LEGACY_REDIRECTS[url.pathname];
		return Response.redirect(resolveTarget(target, url), 301);
	},
};
