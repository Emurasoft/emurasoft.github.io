import type { HTMLElement } from 'node-html-parser'
import type { Lang, NavEntry, NavFact, SidebarSample } from './types'
import { outputDir, resolveHref, resolveToServedUrl, toServedUrl } from './served-url'

export function normalizeText(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export function tagOf(element: HTMLElement): string {
  return element.tagName ? element.tagName.toUpperCase() : ''
}

export function directChildren(element: HTMLElement, tag: string): HTMLElement[] {
  return element.childNodes.filter(
    (node): node is HTMLElement =>
      'tagName' in node && node.tagName && node.tagName.toUpperCase() === tag,
  )
}

export function firstChild(element: HTMLElement, tag: string): HTMLElement | null {
  return directChildren(element, tag)[0] ?? null
}

function anchorOf(li: HTMLElement): HTMLElement | null {
  const direct = firstChild(li, 'A')
  if (direct) {
    return direct
  }
  return li.querySelector('a')
}

/** Build one nav entry from an anchor, resolving the href to a served URL. */
export function navEntryOf(
  anchor: HTMLElement,
  outputFile: string,
  pageUrl: string,
  withChildren: boolean,
): NavEntry {
  const text = normalizeText(anchor.text)
  const href = (anchor.getAttribute('href') ?? '').trim()
  const entry: NavEntry = { text, href, external: false, children: [] }
  if (!href || href.startsWith('#')) {
    entry.href = href === '#' ? pageUrl : href
    return entry
  }
  if (href === '.' || href === './') {
    entry.href = '/' + outputDir(outputFile)
    return entry
  }
  const served = resolveToServedUrl(outputFile, href)
  if (served === null) {
    entry.external = true
    return entry
  }
  entry.href = served
  if (withChildren) {
    entry.children = []
  }
  return entry
}

function resolveCurrentHref(
  anchor: HTMLElement,
  outputFile: string,
  pageUrl: string,
): string | null {
  const href = (anchor.getAttribute('href') ?? '').trim()
  if (href === '#' || href === '') {
    return pageUrl
  }
  if (href === '.' || href === './') {
    return '/' + outputDir(outputFile)
  }
  const served = resolveToServedUrl(outputFile, href)
  if (served === null) {
    return null
  }
  return served
}

function branchOf(
  sectionLi: HTMLElement,
  outputFile: string,
  pageUrl: string,
): NavEntry[] {
  const branchUl = firstChild(sectionLi, 'UL')
  if (!branchUl) {
    return []
  }
  return directChildren(branchUl, 'LI').map((li) => {
    const anchor = anchorOf(li)
    if (!anchor) {
      return { text: normalizeText(li.text), href: '', external: false, children: [] }
    }
    return navEntryOf(anchor, outputFile, pageUrl, false)
  })
}

export function readSidebar(
  root: HTMLElement,
  outputFile: string,
  pageUrl: string,
): SidebarSample {
  const wrapper = root.querySelector('.sphinxsidebarwrapper')
  if (!wrapper) {
    throw new Error(`${outputFile}: no sidebar`)
  }
  const topUl = wrapper.querySelector('ul')
  if (!topUl) {
    throw new Error(`${outputFile}: no top-level sidebar list`)
  }

  const topLevel: NavEntry[] = directChildren(topUl, 'LI').map((li) => {
    const anchor = anchorOf(li)
    if (!anchor) {
      throw new Error(`${outputFile}: top-level sidebar entry without a link`)
    }
    const entry = navEntryOf(anchor, outputFile, pageUrl, false)
    entry.children = []
    return entry
  })

  const sectionLi = directChildren(topUl, 'LI').find((li) =>
    li.classList.contains('current'),
  )
  if (!sectionLi) {
    return {
      outputFile,
      pageUrl,
      topLevel,
      sectionKey: null,
      branch: [],
      current: null,
    }
  }

  const sectionAnchor = anchorOf(sectionLi)
  if (!sectionAnchor) {
    throw new Error(`${outputFile}: current section without a link`)
  }
  const sectionKey = resolveCurrentHref(sectionAnchor, outputFile, pageUrl)
  if (sectionKey === null) {
    throw new Error(`${outputFile}: current section link is external`)
  }

  const branch = branchOf(sectionLi, outputFile, pageUrl)
  const branchUl = firstChild(sectionLi, 'UL')
  let current: string | null = null
  if (branchUl) {
    const currentItems = branchUl.querySelectorAll('li.current')
    if (currentItems.length > 0) {
      const deepest = currentItems[currentItems.length - 1]
      const anchor = anchorOf(deepest)
      if (anchor) {
        current = resolveCurrentHref(anchor, outputFile, pageUrl)
      }
    }
  }

  return { outputFile, pageUrl, topLevel, sectionKey, branch, current }
}

function equalEntries(a: NavEntry[], b: NavEntry[]): boolean {
  return JSON.stringify(a) === JSON.stringify(b)
}

export function buildNav(lang: Lang, samples: SidebarSample[]): NavFact {
  if (samples.length === 0) {
    throw new Error(`${lang}: no sidebar samples`)
  }
  const topLevel = samples[0].topLevel
  for (const sample of samples.slice(1)) {
    if (!equalEntries(topLevel, sample.topLevel)) {
      throw new Error(`${lang}: sidebar top level differs on ${sample.outputFile}`)
    }
  }

  const sections: Record<string, NavEntry[]> = {}
  for (const sample of samples) {
    if (sample.sectionKey === null) {
      continue
    }
    const existing = sections[sample.sectionKey]
    if (existing === undefined) {
      sections[sample.sectionKey] = sample.branch
    } else if (!equalEntries(existing, sample.branch)) {
      throw new Error(
        `${lang}: section branch for ${sample.sectionKey} differs on ${sample.outputFile}`,
      )
    }
  }

  return { topLevel, sections }
}

export { resolveHref, toServedUrl }
