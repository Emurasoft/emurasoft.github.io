import { preferredRepresentation } from '../lib/accept-markdown';
import { entityTagFor, matchesIfNoneMatch } from '../lib/entity-tag';
import { markdownPathForRequest } from '../lib/help-url';
import { HELP_ORIGIN } from '../lib/origin';
import { acceptLanguageTarget } from '../lib/root-redirect';
import { LEGACY_REDIRECTS } from './redirect-map';

interface Env {
	ASSETS: { fetch(request: Request): Promise<Response> };
}

const VARY_ACCEPT = 'Accept';

/**
 * Mark a page response as varying by Accept, so a cache keeps the HTML and
 * Markdown answers to one URL apart. A response that already varies by Accept
 * is returned unchanged.
 */
const withVaryAccept = (response: Response): Response => {
	const vary = response.headers.get('vary');
	if (vary !== null) {
		const names = vary.split(',').map((name) => name.trim().toLowerCase());
		if (names.includes(VARY_ACCEPT.toLowerCase())) {
			return response;
		}
	}
	const headers = new Headers(response.headers);
	if (vary === null || vary.trim() === '') {
		headers.set('Vary', VARY_ACCEPT);
	} else {
		headers.set('Vary', `${vary}, ${VARY_ACCEPT}`);
	}
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
};

/**
 * A copy of a page request that asks the asset server for the stored bytes, so
 * the ETag derived from the body does not depend on the client's encoding.
 */
const withIdentityEncoding = (request: Request): Request => {
	if (request.headers.get('accept-encoding') === 'identity') {
		return request;
	}
	const headers = new Headers(request.headers);
	headers.set('Accept-Encoding', 'identity');
	return new Request(request, { headers });
};

/**
 * Give a page response a strong ETag derived from its body, and answer a
 * matching `If-None-Match` with 304. Only a GET response with status 200 is
 * hashed; the hash covers the body that is returned, so the tag stays correct
 * even if the asset layer supplies one of its own. A Markdown response returns
 * before this point and keeps the asset server's ETag. HEAD has no body to
 * hash, so it keeps the asset server's response as is.
 */
const withEntityTag = async (request: Request, response: Response): Promise<Response> => {
	if (request.method !== 'GET' || response.status !== 200) {
		return response;
	}
	const body = await response.arrayBuffer();
	const etag = await entityTagFor(body);
	const headers = new Headers(response.headers);
	headers.set('ETag', etag);
	if (matchesIfNoneMatch(request.headers.get('if-none-match'), etag)) {
		headers.delete('Content-Length');
		return new Response(null, {
			status: 304,
			statusText: 'Not Modified',
			headers,
		});
	}
	return new Response(body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
};

/**
 * The Markdown asset for a page path, or null when the asset is missing. A 304
 * is a hit too: the asset server matched the client's validator, so the answer
 * belongs to the Markdown representation rather than the HTML page.
 */
const fetchMarkdown = async (request: Request, env: Env, path: string): Promise<Response | null> => {
	const url = new URL(request.url);
	url.pathname = path;
	const response = await env.ASSETS.fetch(new Request(url, request));
	if (response.status !== 200 && response.status !== 304) {
		return null;
	}
	return withVaryAccept(response);
};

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
		if (Object.hasOwn(LEGACY_REDIRECTS, url.pathname)) {
			const target = LEGACY_REDIRECTS[url.pathname];
			return Response.redirect(resolveTarget(target, url), 301);
		}
		const markdownPath = markdownPathForRequest(url.pathname);
		const negotiable = markdownPath !== null && (request.method === 'GET' || request.method === 'HEAD');
		if (negotiable && preferredRepresentation(request.headers.get('accept')) === 'markdown') {
			const markdown = await fetchMarkdown(request, env, markdownPath);
			if (markdown !== null) {
				return markdown;
			}
		}
		let assetRequest = request;
		if (markdownPath !== null && request.method === 'GET') {
			assetRequest = withIdentityEncoding(request);
		}
		const response = await env.ASSETS.fetch(assetRequest);
		if (markdownPath !== null) {
			return withVaryAccept(await withEntityTag(request, response));
		}
		return response;
	},
};
