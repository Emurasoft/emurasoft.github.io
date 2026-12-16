# WebP converter

`convert.ts` is a Bun CLI that converts the raster images in the Help `public/<lang>/_images` folders to WebP in place: it writes a WebP with the same stem beside each source and deletes the source. `rewrite-references.ts` then points the Markdown destinations in `src/content/help` at the new `.webp` names. Both encode with sharp, which ships libwebp, so they need no external encoder.

Every page resolves an image by basename from its language's `_images` folder, so the extension is free to change; no Astro resolver change is needed. The build reads each image's intrinsic size to emit `width` and `height`, so `src/lib/markdown/image-size.ts` must understand WebP headers before the images are converted.

`src/lib/public-image-formats.test.ts` fails when a PNG, JPEG, GIF, AVIF, BMP, TIFF, ICO, or HEIC file remains anywhere under `public/`. SVG is the only image format left there. Run both commands after adding a screenshot.

## Running the converter

Run it from the repository root:

```powershell
bun run webp
```

With no argument it converts every existing `public/<lang>/_images` folder. `--dir` narrows the run to a directory relative to the repository root and may be repeated; it must resolve strictly inside `<root>/public`, and an explicit directory that does not exist is an error. A symbolic link anywhere in the path below the repository root is rejected, even when it points inside `public/`, and each source and destination is checked again around writes and deletion. `-h` and `--help` print the usage; `--` ends flag parsing.

```powershell
bun run webp --dir public/en/_images
```

stderr carries one line per converted image, a summary per directory, and then a total:

```text
convert: wrote public/en/_images/bookmarkclear.webp (PNG 24.3 KB -> WebP 12.1 KB, 256 colors, 2.0% of pixels changed)
convert: public/en/_images: 185 converted, 0 unchanged, 0 failed
convert: 185 converted, 0 unchanged, 0 failed
```

Exit code 0 when every image was written or was already up to date, 1 when any image failed or two files would write the same WebP, and 2 for a usage error. A failed image is reported and the remaining files still convert. A destination collision fails the whole run before anything is written. Running the command a second time rewrites nothing.

## Rewriting the references

```powershell
bun run webp:refs
```

The command builds a map from the `.webp` names in each `public/<lang>/_images` folder, keyed by lowercase stem, then walks every `.md` under the matching `src/content/help/<lang>`. A Markdown destination whose last segment ends in `.png`, `.jpg`, or `.jpeg` is looked up by stem (after `decodeURIComponent`) and replaced with the mapped `.webp` name. The directory prefix, any `?query` and `#fragment`, angle brackets, and every other byte of the file stay untouched, including line endings. External, root-absolute, and non-raster destinations (SVG, pages) are left alone.

stderr carries one summary per language and a total:

```text
rewrite: en: 1,203 references in 703 files
rewrite: 2,208 references in 1,253 files across 5 languages
```

Exit code 0 when every raster reference was rewritten and none is unmatched, 1 when a raster reference has no WebP counterpart (`error: no WebP image for "<url>" in <file>`) or a file cannot be read or written, and 2 for a usage error.

## Settings

Settings depend only on the format detected from the file's bytes. The rules are the same as the standalone converter the tool was adapted from; the four encoding modules are copied unchanged.

| Source | Output | Settings |
| --- | --- | --- |
| PNG, single-frame GIF, TIFF, AVIF | WebP | lossless, effort 6 |
| JPEG | WebP | quality 60, effort 4 |
| WebP, lossless | WebP | lossless, effort 6 |
| WebP, lossy or animated | copied byte for byte | none |
| SVG | copied byte for byte, `.svg` name | none |
| Animated GIF, multi-page TIFF, BMP, HEIC (non-AV1), PDF, JXL, JP2, unknown | rejected | `error: …` |

Every lossless result, including a lossless WebP input, is also tried at 256 colors, and that encoding is written when it is smaller and either changes under 5% of its pixels, or the source file is over 100 KB and it changes at most 15%. The rule lives in `quantize.ts`, so the thresholds are declared once. A JPEG is never quantized, and a quantization failure warns with `warning: skipped quantization: <path>: <message>` and keeps the plain encoding.

`media-encode.ts` normalizes every source to 8-bit sRGB before encoding, ignores embedded ICC profiles, does not apply EXIF orientation (and warns when orientation is set), and carries no metadata into the output. An encoded WebP that differs in size from its source is an error rather than a resize. An output larger than its source is still written, as is an SVG or animated WebP copied through.

## What it does not do

The converter does not write into a separate destination folder and does not use the source tool's pixel-key deduplication: two files with identical pixels may both be referenced by name, so each one has to keep its own file. It does not rewrite Markdown references; `rewrite-references.ts` does that. The rewriter does not convert images or add a fallback for browsers that cannot decode WebP.
