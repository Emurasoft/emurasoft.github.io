import { posix } from 'node:path'
import { ORIGIN } from './types'

const SAFE = /[A-Za-z0-9_.~-]/
const SCHEME = /^[A-Za-z][A-Za-z0-9+.-]*:/
const EXTERNAL_SCHEMES = ['mailto:', 'javascript:', 'data:']

/** Percent-encode one path segment the way Python's quote() does. */
function encodeSegment(segment: string): string {
  const bytes = new TextEncoder().encode(segment)
  let out = ''
  for (const byte of bytes) {
    const char = String.fromCharCode(byte)
    if (byte < 0x80 && SAFE.test(char)) {
      out += char
    } else {
      out += '%' + byte.toString(16).toUpperCase().padStart(2, '0')
    }
  }
  return out
}

export function encodePath(path: string): string {
  return path.split('/').map(encodeSegment).join('/')
}

/** Mirror help_urls.served_path(). */
export function servedPath(docname: string): string {
  if (docname === 'index') {
    return ''
  }
  if (docname.endsWith('/index')) {
    return encodePath(docname.slice(0, -'index'.length))
  }
  return encodePath(docname)
}

/** Mirror help_urls.served_url(). */
export function servedUrl(url: string): string {
  if (url.endsWith('/index.html')) {
    return url.slice(0, -'index.html'.length)
  }
  if (url.endsWith('.html')) {
    return url.slice(0, -'.html'.length)
  }
  return url
}

export function isExternalHref(href: string): boolean {
  if (href.startsWith('//')) {
    return true
  }
  if (EXTERNAL_SCHEMES.some((scheme) => href.startsWith(scheme))) {
    return true
  }
  return SCHEME.test(href)
}

export function isHelpUrl(url: string): boolean {
  return url.startsWith('https://help.emeditor.com/')
}

/** Return the directory of an output file, with a trailing slash. */
export function outputDir(outputFile: string): string {
  return posix.dirname(outputFile) + '/'
}

/**
 * Resolve an internal href against the output file's directory and return a
 * path relative to the build root. Anchors and external links return null.
 */
export function resolveHref(outputFile: string, href: string): string | null {
  const trimmed = href.trim()
  if (!trimmed || trimmed.startsWith('#')) {
    return null
  }
  if (isExternalHref(trimmed)) {
    return null
  }
  const withoutFragment = trimmed.split('#')[0].split('?')[0]
  if (!withoutFragment) {
    return null
  }
  if (withoutFragment.startsWith('/')) {
    return posix.normalize(withoutFragment.slice(1))
  }
  return posix.normalize(posix.join(outputDir(outputFile), withoutFragment))
}

/** Turn a build-root-relative path into an absolute served URL. */
export function toServedUrl(pathFromRoot: string): string {
  return '/' + servedUrl(pathFromRoot)
}

export function resolveToServedUrl(outputFile: string, href: string): string | null {
  const resolved = resolveHref(outputFile, href)
  if (resolved === null) {
    return null
  }
  return toServedUrl(resolved)
}

/** Strip the language directory and ".html" from a build-root-relative path. */
export function docnameFromOutput(outputFile: string): string {
  const withoutHtml = outputFile.endsWith('.html')
    ? outputFile.slice(0, -'.html'.length)
    : outputFile
  return withoutHtml.split('/').slice(1).join('/')
}

/** Map an absolute help URL to a docname, or null for another origin. */
export function docnameFromUrl(url: string, lang: string): string | null {
  const prefix = `${ORIGIN}/${lang}/`
  if (!url.startsWith(prefix)) {
    return null
  }
  let rest = url.slice(prefix.length)
  if (rest === '' || rest.endsWith('/')) {
    rest += 'index'
  }
  return rest
}

