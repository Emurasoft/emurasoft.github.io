import { Glob } from 'bun'
import { readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import {
  extractGenerated,
  extractLocalized,
  extractPage,
  extractRedirect,
  extractRoot,
  extractSitemap,
  readOrphan,
  type PageExtraction,
} from './baseline/extract'
import { buildNav } from './baseline/nav'
import {
  BUILD_VERSION,
  EXPECTED_ORPHANS,
  EXPECTED_PAGES,
  EXPECTED_REDIRECTS,
  EXPECTED_SITEMAPS,
  FREEZE_TAG,
  LANGS,
  type FreezeFact,
  type Lang,
  type LocalizedFact,
  type PageFact,
  type RedirectFact,
  type RootFact,
} from './baseline/types'
import { verifyFixture } from './baseline/verify'
import {
  directoriesEqual,
  replaceDirectory,
  writeFixture,
  type FixtureData,
} from './baseline/write'

const ROOT = resolve(import.meta.dir, '..')
const BUILD_ROOT = `${ROOT}/_build/baseline`
const FIXTURE = `${ROOT}/tests/fixtures/baseline`
const TEMP = `${ROOT}/tests/fixtures/baseline.tmp`
const isWindows = process.platform === 'win32'
const VENV = `${ROOT}/.venv/Scripts`
const SPHINX = `${VENV}/sphinx-build${isWindows ? '.exe' : ''}`
const PYTHON = `${VENV}/python${isWindows ? '.exe' : ''}`

const CONTENT_PATHS = ['en', 'ja', 'ko', 'zh-cn', 'zh-tw', '_add_to_build', 'conf.py', 'version']

const DIRTY_MESSAGE =
  'content tree is dirty; commit or stash changes under en/, ja/, ko/, zh-cn/, zh-tw/, conf.py, version, or _add_to_build/ before capturing (git dates would be wrong)'

interface RunResult {
  stdout: string
  stderr: string
  exitCode: number
}

async function run(
  command: string,
  args: string[],
  options: { cwd?: string; env?: Record<string, string>; inherit?: boolean } = {},
): Promise<RunResult> {
  const proc = Bun.spawn([command, ...args], {
    cwd: options.cwd ?? ROOT,
    env: options.env ? { ...process.env, ...options.env } : process.env,
    stdout: options.inherit ? 'inherit' : 'pipe',
    stderr: options.inherit ? 'inherit' : 'pipe',
  })
  const exitCode = await proc.exited
  const stdout = options.inherit ? '' : await new Response(proc.stdout as ReadableStream).text()
  const stderr = options.inherit ? '' : await new Response(proc.stderr as ReadableStream).text()
  return { stdout, stderr, exitCode }
}

async function git(args: string[]): Promise<string> {
  const result = await run('git', args)
  if (result.exitCode !== 0) {
    throw new Error(`git ${args.join(' ')} failed: ${result.stderr.trim()}`)
  }
  return result.stdout.trim()
}

function format(value: number): string {
  return value.toLocaleString('en-US')
}

async function preflight(): Promise<void> {
  const dirty = await git(['status', '--porcelain', '--', ...CONTENT_PATHS])
  if (dirty.length > 0) {
    throw new Error(DIRTY_MESSAGE)
  }
  const shallow = await git(['rev-parse', '--is-shallow-repository'])
  if (shallow !== 'false') {
    throw new Error('the clone is shallow; fetch the full history before capturing')
  }
  if (!(await Bun.file(`${ROOT}/version`).exists())) {
    throw new Error('the root version file is missing')
  }
  const sphinx = await run(SPHINX, ['--version'])
  const version = sphinx.stdout.trim().split('\n').pop()?.trim() ?? ''
  if (sphinx.exitCode !== 0 || version !== '8.2.3') {
    throw new Error(`expected Sphinx 8.2.3, found ${version || 'none'}`)
  }
}

async function toolVersion(args: string[]): Promise<string> {
  const result = await run(PYTHON, args)
  if (result.exitCode !== 0) {
    throw new Error(result.stderr.trim())
  }
  return result.stdout.trim()
}

async function buildFreeze(): Promise<FreezeFact> {
  const [tagCommit, commit, commitDate, pythonVersion, mystParser] = await Promise.all([
    git(['rev-list', '-n1', FREEZE_TAG]),
    git(['rev-parse', 'HEAD']),
    git(['log', '-1', '--format=%cI']),
    toolVersion(['--version']),
    toolVersion(['-c', 'import myst_parser; print(myst_parser.__version__)']),
  ])
  const python = pythonVersion.replace(/^Python\s+/, '').trim()
  return {
    tag: FREEZE_TAG,
    tagCommit,
    commit,
    commitDate,
    platform: process.platform,
    python,
    sphinx: '8.2.3',
    mystParser,
    builder: 'servedhtml',
    version: BUILD_VERSION,
    buildCommand: `PROJECT=<lang> .venv/Scripts/sphinx-build -b servedhtml --jobs auto -D git_last_updated_timezone=UTC -W --keep-going -n . _build/baseline/<lang>`,
    checks: ['.venv/Scripts/python check_served_urls.py _build/baseline'],
    expectedPages: EXPECTED_PAGES,
    expectedOrphans: EXPECTED_ORPHANS,
    expectedRedirects: EXPECTED_REDIRECTS,
    expectedSitemaps: EXPECTED_SITEMAPS,
  }
}

async function buildLanguages(): Promise<void> {
  await rm(BUILD_ROOT, { recursive: true, force: true })
  const versionFile = `${ROOT}/version`
  const original = Buffer.from(await Bun.file(versionFile).arrayBuffer())
  await Bun.write(versionFile, `${BUILD_VERSION}\n`)
  try {
    for (const lang of LANGS) {
      const outDir = `${BUILD_ROOT}/${lang}`
      const result = await run(
        SPHINX,
        [
          '-b',
          'servedhtml',
          '--jobs',
          'auto',
          '-D',
          'git_last_updated_timezone=UTC',
          '-W',
          '--keep-going',
          '-n',
          '.',
          outDir,
        ],
        { env: { PROJECT: lang }, inherit: true },
      )
      if (result.exitCode !== 0) {
        throw new Error(`sphinx-build failed for ${lang} (exit ${result.exitCode})`)
      }
    }
    const check = await run(PYTHON, ['check_served_urls.py', '_build/baseline'])
    if (check.exitCode !== 0) {
      throw new Error(`check_served_urls failed:\n${check.stdout}${check.stderr}`)
    }
  } finally {
    await Bun.write(versionFile, original)
  }
}

async function listHtml(directory: string): Promise<string[]> {
  const files: string[] = []
  for await (const relative of new Glob('**/*.html').scan({ cwd: directory })) {
    files.push(relative.split('\\').join('/'))
  }
  return files.sort()
}

async function extractLanguage(lang: Lang): Promise<{
  pages: PageFact[]
  samples: PageExtraction['sample'][]
}> {
  const languageRoot = `${BUILD_ROOT}/${lang}`
  const outputs = (await listHtml(languageRoot)).filter(
    (file) => file !== 'search.html' && file !== 'genindex.html',
  )
  const pages: PageFact[] = []
  const samples: PageExtraction['sample'][] = []
  for (const relative of outputs) {
    const outputFile = `${lang}/${relative}`
    const html = await Bun.file(`${languageRoot}/${relative}`).text()
    const docname = relative.slice(0, -'.html'.length)
    const orphan = await readOrphan(ROOT, `${lang}/${docname}.md`)
    const { fact, sample } = extractPage(lang, outputFile, html, orphan)
    pages.push(fact)
    samples.push(sample)
  }
  const order = pages
    .map((page, index) => ({ page, sample: samples[index] }))
    .sort((a, b) => (a.page.url < b.page.url ? -1 : a.page.url > b.page.url ? 1 : 0))
  return {
    pages: order.map((item) => item.page),
    samples: order.map((item) => item.sample),
  }
}

async function checkRawTree(pages: Record<Lang, PageFact[]>): Promise<void> {
  for (const lang of LANGS) {
    for (const page of pages[lang]) {
      if (!(await Bun.file(`${BUILD_ROOT}/${page.outputFile}`).exists())) {
        throw new Error(`${page.outputFile}: output file missing from the raw tree`)
      }
      for (const image of page.images) {
        if (!image.src.startsWith('/')) {
          continue
        }
        if (!(await Bun.file(`${BUILD_ROOT}${image.src}`).exists())) {
          throw new Error(`${page.docname}: image not found: ${image.src}`)
        }
      }
    }
  }
}

async function extractRedirects(docnames: Record<Lang, Set<string>>): Promise<RedirectFact[]> {
  const redirects: RedirectFact[] = []
  for (const lang of LANGS) {
    const directory = `${ROOT}/_add_to_build/${lang}`
    const entries = await readdir(directory, { withFileTypes: true })
    const names = entries
      .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
      .map((entry) => entry.name)
      .sort()
    for (const name of names) {
      const sourceFile = `${lang}/${name}`
      const html = await Bun.file(`${directory}/${name}`).text()
      redirects.push(extractRedirect(lang, sourceFile, html, docnames[lang]))
    }
  }
  return redirects
}

async function findTutorialHtml(lang: Lang, pages: PageFact[]): Promise<string> {
  for (const page of pages) {
    if (!page.docname.startsWith('macro/tutorial/') || page.docname === 'macro/tutorial/index') {
      continue
    }
    const html = await Bun.file(`${BUILD_ROOT}/${page.outputFile}`).text()
    if (html.includes('nextprevious')) {
      return html
    }
  }
  throw new Error(`${lang}: no macro tutorial page with a next/previous block`)
}

async function capture(): Promise<void> {
  await preflight()
  const freeze = await buildFreeze()
  console.log(`baseline: freeze ${freeze.commit.slice(0, 9)} (pre-move HEAD), version ${freeze.version}`)
  console.log(`baseline: building ${LANGS.join(', ')}...`)
  await buildLanguages()

  const pages: Record<Lang, PageFact[]> = {} as Record<Lang, PageFact[]>
  const nav = {} as FixtureData['nav']
  const sitemaps = {} as FixtureData['sitemaps']
  const generated = {} as FixtureData['generated']
  const localized = {} as Record<Lang, LocalizedFact>
  const docnames = {} as Record<Lang, Set<string>>

  for (const lang of LANGS) {
    const { pages: languagePages, samples } = await extractLanguage(lang)
    pages[lang] = languagePages
    nav[lang] = buildNav(lang, samples)
    docnames[lang] = new Set(languagePages.map((page) => page.docname))
  }

  await checkRawTree(pages)

  const generatedDocnames = new Set(['search', 'genindex'])
  for (const lang of LANGS) {
    const languageRoot = `${BUILD_ROOT}/${lang}`
    const sitemapXml = await Bun.file(`${languageRoot}/sitemap.xml`).text()
    sitemaps[lang] = extractSitemap(sitemapXml, docnames, generatedDocnames)
    const searchHtml = await Bun.file(`${languageRoot}/search.html`).text()
    const genindexHtml = await Bun.file(`${languageRoot}/genindex.html`).text()
    generated[lang] = extractGenerated(searchHtml, genindexHtml)
    const homeHtml = await Bun.file(`${languageRoot}/index.html`).text()
    const tutorialHtml = await findTutorialHtml(lang, pages[lang])
    localized[lang] = extractLocalized(homeHtml, tutorialHtml, searchHtml, genindexHtml)
  }

  const redirects = await extractRedirects(docnames)
  const root: RootFact = await extractRoot(ROOT)

  const totalPages = LANGS.reduce((sum, lang) => sum + pages[lang].length, 0)
  const pageCounts = LANGS.map((lang) => `${lang} ${format(pages[lang].length)}`).join(', ')
  console.log(`baseline: pages ${format(totalPages)} (${pageCounts})`)
  console.log(
    `baseline: orphans ${format(LANGS.reduce((sum, lang) => sum + pages[lang].filter((page) => page.orphan).length, 0))}`,
  )
  const redirectCounts = LANGS.map(
    (lang) => `${lang} ${format(redirects.filter((redirect) => redirect.lang === lang).length)}`,
  ).join(', ')
  const external = redirects.filter((redirect) => redirect.external).length
  console.log(
    `baseline: redirects ${format(redirects.length)} (${redirectCounts}), ${external} external`,
  )
  console.log(
    `baseline: sitemaps ${LANGS.map((lang) => format(sitemaps[lang].urls.length)).join(' / ')}`,
  )

  const data: FixtureData = {
    freeze,
    pages,
    nav,
    sitemaps,
    generated,
    redirects,
    localized,
    root,
  }

  try {
    await writeFixture(TEMP, data)
    await verifyFixture(TEMP)
    if (await directoriesEqual(TEMP, FIXTURE)) {
      await rm(TEMP, { recursive: true, force: true })
      console.log('baseline: unchanged')
    } else {
      await replaceDirectory(TEMP, FIXTURE)
      console.log('baseline: wrote tests/fixtures/baseline')
    }
  } catch (error) {
    await rm(TEMP, { recursive: true, force: true })
    throw error
  }
  console.log('baseline: verified')
}

function usage(): void {
  console.log(`Usage: bun run baseline [--verify]

  (no flags)  Build all five languages and capture tests/fixtures/baseline
  --verify    Check the committed fixture without building
  --help      Show this help`)
}

async function main(): Promise<void> {
  const args = process.argv.slice(2)
  if (args.includes('--help')) {
    usage()
    return
  }
  if (args.includes('--verify')) {
    if (args.length > 1) {
      usage()
      process.exitCode = 2
      return
    }
    try {
      await verifyFixture(FIXTURE)
      console.log('baseline: verified')
    } catch (error) {
      console.error(`baseline: ${(error as Error).message}`)
      process.exitCode = 1
    }
    return
  }
  if (args.length > 0) {
    usage()
    process.exitCode = 2
    return
  }
  try {
    await capture()
  } catch (error) {
    console.error(`baseline: ${(error as Error).message}`)
    process.exitCode = 1
  }
}

void main()
