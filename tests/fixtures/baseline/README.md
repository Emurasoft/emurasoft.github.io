# Sphinx baseline fixture

This directory records what the Sphinx build produced immediately before the Astro migration. Steps 4–11 compare their output against these files. Treat them as permanent read-only history; they can no longer be regenerated.

## Freeze point

- Release tag: `26.4.1` (provenance only; both 26.4.1 and 26.4.2 point at `8ffdafa45545b3d818c3f54ce44a3de8774c8cbf`)
- Built commit: `cbf8dac92e5f11b4380a00e55b3af1e64457453c` on `main`, 2026-11-22T23:02:14-08:00
- Version file during the build: `26.4.1`
- Platform: win32, Python 3.15.1, Sphinx 8.2.3, myst-parser 5.1.0
- Builder: `servedhtml`

The tag does not identify the freeze commit. The site behavior captured here is the deployed `main` build, which is ahead of the release tag.

## Verifying

The Sphinx sources and Python tooling were removed when the Astro migration finished, so this fixture can no longer be regenerated. The only remaining operation is verification:

```
bun install
bun run baseline:verify
```

The command reads the committed files field by field and checks them against the expected counts. It needs only Bun.

## Expected counts

| Language | Pages |
| --- | --- |
| en | 2,449 |
| ja | 2,443 |
| ko | 1,807 |
| zh-cn | 2,447 |
| zh-tw | 2,448 |

- Content pages: 11,594
- Orphan pages: 325
- Redirect stubs: 11,762
- Sitemap URLs: 2,450 / 2,445 / 1,809 / 2,449 / 2,450

## Layout

- `freeze.json`: commit, tag, tool versions, build command, and expected counts.
- `pages/<lang>.jsonl`: one page per line, sorted by URL.
- `nav/<lang>.json`: the sidebar top level and one branch per section, extracted from the raw sidebar before post-build processing.
- `sitemaps/<lang>.json`: every URL with its lastmod and both alternate maps.
- `generated/<lang>.json`: facts for the search and genindex pages.
- `redirects.json`: every stub in `_add_to_build`.
- `localized.json`: title suffixes, footer text, and labels per language.
- `root.json`: verbatim root files plus the redirect and 404 facts.

## Fields

Each page record contains: `docname`, `sourcePath`, `outputFile`, `url`, `title`, `h1`, `description`, `canonical`, `htmlLang`, `orphan`, `headings`, `pageToc`, `breadcrumbs`, `prevNext`, `images`, `visibleToctrees`, `sidebar`, and `footer`. Headings carry the nearest enclosing section id. `pageToc` is `null` when the right sidebar is absent. `breadcrumbs` and `prevNext` are `null` when the theme emits no block. Image and link targets are absolute served URLs.

A heading id comes from the `<section>` that encloses the heading in the captured HTML. Raw HTML in the content can confuse the capture's parser, leaving the id `null` (the section was lost) or set to an earlier heading's id (the heading sits inside that heading's section). The page TOC in the same record lists the real sections, so the parity check reads a listed heading's id from its TOC anchor; a heading the TOC does not list has no id of its own and its id is not compared.

## Determinism

There is no capture timestamp. A second run at the same commit writes byte-identical files except for the copyright year in footer strings, which changes only when the capture crosses a calendar year.

## Deliberate differences

These are recorded as Sphinx produced them, but later steps intentionally change them, so parity checks exclude them:

- Search result content (the main plan's D7 replaces it).
- Root 404 `noindex` and the visible root fallback (the main plan's D8 adds both).
- The sitemaps omit the `search` and `genindex` pages, which Sphinx listed; the search page is `noindex` and the index page is an empty stub, so neither is submitted.
- The `genindex` page is `noindex`, while Sphinx left the empty index page indexable.
- The five hreflang alternates emitted for every URL even when a translation is missing; `existingAlternates` is the derived, existence-filtered view and is not Sphinx output.
- The redirect `.html` hop in `targetRaw` (the main plan's D8 normalizes it).
- Last-updated dates: Sphinx recorded the Git author date at the freeze commit, but the Help footer no longer displays a last-updated date; the Astro build still derives sitemap `lastmod` values from the checkout. Parity removes the last-updated clause from both the baseline and the built footer and compares the remaining copyright text, while every remaining sitemap URL and alternate is still compared; sitemap `lastmod` values are not compared.
- The homepage logo alt text: Sphinx repeated the image's file path, while the Astro content describes it as `EmEditor`, so parity compares that image by source only.
- Image file extensions: the baseline records the `.png` and `.jpg` URLs Sphinx served, while the site now serves WebP under the same names, so parity compares every `/_images/` source with its raster extension normalized to `.webp`; the baseline data files are unchanged.
- Empty headings: Sphinx rendered a heading for a `##` line with no text and listed it in the page contents as an unlabeled link. The Astro pipeline drops both the heading and its contents entry and recomputes the outline levels of the remaining entries, so parity compares the baseline headings and page contents with the empty entries removed and their levels recomputed.
