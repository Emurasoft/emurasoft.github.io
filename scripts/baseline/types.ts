export type Lang = 'en' | 'ja' | 'ko' | 'zh-cn' | 'zh-tw'

export const LANGS: Lang[] = ['en', 'ja', 'ko', 'zh-cn', 'zh-tw']

export const BUILD_VERSION = '26.4.1'
export const FREEZE_TAG = '26.4.1'
export const ORIGIN = 'https://help.emeditor.com'

export interface NavEntry {
  text: string
  href: string
  external: boolean
  children: NavEntry[]
}

export interface Heading {
  level: 1 | 2 | 3
  text: string
  id: string | null
}

export interface TocEntry {
  level: number
  text: string
  href: string
}

export interface PageFact {
  docname: string
  sourcePath: string
  outputFile: string
  url: string
  title: string
  h1: string
  description: string
  canonical: string
  htmlLang: string
  orphan: boolean
  headings: Heading[]
  pageToc: TocEntry[] | null
  breadcrumbs: { parents: { text: string; href: string }[]; current: string } | null
  prevNext: {
    prev: { label: string; title: string; href: string }
    next: { label: string; title: string; href: string }
  } | null
  images: { src: string; alt: string }[]
  visibleToctrees: NavEntry[]
  sidebar: { section: string | null; current: string | null }
  footer: string
}

export interface SidebarSample {
  outputFile: string
  pageUrl: string
  topLevel: NavEntry[]
  sectionKey: string | null
  branch: NavEntry[]
  current: string | null
}

export interface NavFact {
  topLevel: NavEntry[]
  sections: Record<string, NavEntry[]>
}

export interface SitemapUrl {
  loc: string
  lastmod: string | null
  alternates: Record<string, string>
  existingAlternates: Record<string, string>
}

export interface SitemapFact {
  urls: SitemapUrl[]
}

export interface GeneratedPageFact {
  title: string
  canonical: string
  htmlLang: string
  noindex: boolean
}

export interface GeneratedFact {
  search: GeneratedPageFact
  genindex: GeneratedPageFact
}

export interface RedirectFact {
  lang: string
  sourceFile: string
  sourceUrl: string
  sourceUrlWithHtml: string
  targetRaw: string
  target: string
  external: boolean
  targetExists: boolean | null
}

export interface RootFact {
  files: Record<string, { content: string; sha256: string }>
  rootRedirect: {
    noscriptRefresh: string
    languageMap: Record<string, string>
    defaultLanguage: string
    hasVisibleFallback: boolean
  }
  root404: { title: string; canonical: string; htmlLang: string; noindex: boolean }
}

export interface LocalizedFact {
  titleSuffix: string
  htmlLang: string
  homeFooterText: string
  previousTopicLabel: string
  nextTopicLabel: string
  searchTitle: string
  indexTitle: string
  searchPlaceholder: string
}

export interface FreezeFact {
  tag: string
  tagCommit: string
  commit: string
  commitDate: string
  platform: string
  python: string
  sphinx: string
  mystParser: string
  builder: string
  version: string
  buildCommand: string
  checks: string[]
  expectedPages: Record<Lang, number>
  expectedOrphans: number
  expectedRedirects: Record<Lang, number>
  expectedSitemaps: Record<Lang, number>
}

export const EXPECTED_PAGES: Record<Lang, number> = {
  en: 2449,
  ja: 2443,
  ko: 1807,
  'zh-cn': 2447,
  'zh-tw': 2448,
}

export const EXPECTED_ORPHANS = 325

export const EXPECTED_REDIRECTS: Record<Lang, number> = {
  en: 2489,
  ja: 2489,
  ko: 1805,
  'zh-cn': 2489,
  'zh-tw': 2490,
}

export const EXPECTED_SITEMAPS: Record<Lang, number> = {
  en: 2450,
  ja: 2445,
  ko: 1809,
  'zh-cn': 2449,
  'zh-tw': 2450,
}
