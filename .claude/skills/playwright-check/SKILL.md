---
name: playwright-check
description: Check how the EmEditor Astro site renders in a real browser with Playwright, measuring elements, computed styles, text, attributes, or accessibility snapshots. Use this skill whenever the user asks how a page or component looks or behaves, why a layout is off, whether an element is sized, positioned, aligned, or on top, or wants browser measurement or DOM inspection of the local site, even when they do not say "Playwright" or "browser".
---

# Playwright check

Answer questions about the rendered site with facts from the browser instead of guesses from the source. The script runs a list of actions in one page session, so each action sees the state that an earlier click, hover, focus, or key press produced.

## Workflow

1. Pick the page and the question. Use a site path for `url`, such as `/en/`, `/en/cmd/`, or `/en/cmd/csv/align_center`; the script resolves it against the dev server. Every route starts with a language code (`en`, `ja`, `ko`, `zh-cn`, `zh-tw`). The root `/` is a client-side redirect to one of them, so name the language route you mean. Section pages end with `/` and leaf pages do not, and both load as written.
2. Run the helper from the repository root with the PowerShell tool to get a plan path unique to this run:

   ```powershell
   pwsh -NoProfile -File .claude/skills/scripts/new-temp-plan.ps1 playwright-check
   ```

   It prints an absolute path such as `C:\Users\<you>\AppData\Local\Temp\playwright-check-k3m7\plan.json`. Write the JSON plan to that exact path with the Write tool, so decimal points, quotes, and braces never pass through PowerShell quoting. Do not shorten it to `%TEMP%` or any other shorthand. A follow-up plan gets a new path: run the helper again rather than reusing a previous one.
3. Run it from the repository root, using the path printed in step 2 in place of `<printed path>`:

   ```powershell
   bun .claude/skills/playwright-check/scripts/probe.ts "<printed path>"
   ```

   After the run succeeds, delete the temporary plan file and its now-empty folder:

   ```powershell
   Remove-Item -LiteralPath "<printed path>"
   Remove-Item -LiteralPath (Split-Path -Parent "<printed path>")
   ```

   If the probe fails, keep the folder and report its path so the plan can be inspected.

4. Read the JSON from stdout. It includes the resolved page URL, one entry per action, console errors, page errors, and failed requests. Ask a follow-up plan only when the first answer leaves something open; a new run is fast. When the answer settles the question and no further check is coming, stop the server as described under [Dev server](#dev-server).

## Prefer data over screenshots

Measurements are precise, cheap to read, and answer most questions. Screenshots cost image tokens, are easy to misread at small sizes, and cannot state a pixel value. Reach for `measure`, `styles`, `text`, `attr`, `aria`, and `eval` first, and take a screenshot only when the question is inherently visual and the numbers cannot settle it, such as an icon mask rendering, an image asset, or paint order that `elementFromPoint` does not explain.

When a screenshot is the right tool, prefer an element shot (`selector`) over the full page, and say in your answer what the image shows.

## Reads and writes

The actions are a convenience layer for reading the page, and each read returns compact data shaped for the question.

Write operations belong in `eval`: filling a field, setting a value, toggling a class, scrolling, or dispatching an event is page code. Expressing it as an `eval` expression keeps the action list small and puts the behavior next to the question that needs it. `click`, `hover`, `focus`, and `press` stay as actions because they drive the page's own handlers and are usually setup for a read.

A fill has to go through the native setter and fire the events that listeners expect. The Help pages have no contact form; the search field at `#searchbox input` is the only text input, so it is the one to fill:

```json
{
  "url": "/en/",
  "actions": [
    {
      "type": "eval",
      "expression": "(() => { const input = document.querySelector('#searchbox input'); const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; input.focus(); set.call(input, 'macro'); input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true })); return { value: input.value, name: input.name }; })()"
    }
  ]
}
```

Assigning `input.value` directly skips the native setter and the events, so listeners never see the change. Use `HTMLTextAreaElement.prototype` for a textarea. Scripted input does not set the browser's "user interacted" flag, so `:user-invalid` stays false even when the value is invalid; check `checkValidity()` or `:invalid` instead of expecting the user-invalid styling. The search field is hidden below the site breakpoint of 50rem. A hidden input still accepts a scripted value, but `focus()` lands nowhere, so keep a viewport at least that wide (the default 1440×900 qualifies) when the focus itself matters. Follow the write with a read action such as `styles` or `measure` to inspect the result.

When the page needs a frame to settle, await it inside the expression and return the value; Playwright waits for the promise:

```json
{ "type": "eval", "expression": "(async () => { window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' }); await new Promise(requestAnimationFrame); return { scrollY }; })()" }
```

The site does not set smooth scrolling, so a scripted jump lands at once; `behavior: 'instant'` states that intent and keeps the jump from animating if a stylesheet later adds `scroll-behavior: smooth`.

## Plan format

```json
{
  "url": "/en/cmd/",
  "viewport": { "width": 1440, "height": 900 },
  "deviceScaleFactor": 1,
  "colorScheme": "light",
  "reducedMotion": "no-preference",
  "waitUntil": "load",
  "console": "errors",
  "actions": [
    { "type": "measure", "selector": "#top_nav" },
    { "type": "styles", "selector": "#searchbox input", "properties": ["height", "border-color"] }
  ]
}
```

Only `actions` is required. `viewport` defaults to 1440×900, `colorScheme` to `light`, `waitUntil` to `load`, and `console` to `errors`. Use `waitUntil: "networkidle"` when a measurement depends on late-loading images. Use `reducedMotion: "reduce"` to check the motion-reduced path.

## Actions

| Action | Fields | Result |
| --- | --- | --- |
| `measure` | `selector`, `limit` | Number of matches and, for each shown match, `visible` and its viewport `box` (`x`, `y`, `width`, `height`) |
| `styles` | `selector`, `properties`, `pseudo`, `limit` | Computed values per match; use CSS property names such as `border-color` |
| `text` | `selector`, `mode`, `visibleOnly`, `limit` | Trimmed `innerText` (default) or `textContent` per match |
| `html` | `selector`, `mode`, `maxLength`, `visibleOnly`, `limit` | `innerHTML` (default) or `outerHTML`, truncated |
| `attr` | `selector`, `names`, `visibleOnly`, `limit` | Requested attributes per match, `null` when unset |
| `count` | `selector` | Number of matches |
| `exists` | `selector` | `true` when at least one match exists |
| `aria` | `selector`, `limit` | Playwright accessibility snapshot per match |
| `eval` | `expression` | Evaluated in the page; use it for reads the actions do not cover and for writes such as filling fields or scrolling. Must return JSON-serializable data. The expression appears in the result only when the action fails, so a plan that repeats one does not repeat it in the output |
| `click` / `hover` / `focus` | `selector`, `index` | Performs the interaction and keeps its state for later actions |
| `press` | `key` | Presses a key on the focused element |
| `wait` | `ms`, or `selector` with `state` and `timeout` | Waits for time or an element state |
| `goto` | `url` | Navigates to another page in the same session |
| `viewport` | `width`, `height` | Resizes the page for the rest of the plan, so one run can check several widths; re-hovers the pointer target |
| `screenshot` | `path`, `selector`, `fullPage` | Writes a PNG and returns its absolute path |

`measure`, `styles`, `text`, `html`, `attr`, and `aria` report `matches`, the number of elements the selector found, alongside the data for the first `limit` of them. `count` and `exists` answer with a single number or flag.

`visibleOnly: true` on `text`, `html`, and `attr` skips the elements the browser is not showing, such as a collapsed submenu's links, and adds `visibleMatches` beside `matches`. Without it, hidden content reads as if it were on screen.

`limit` defaults to 10 matches. Selectors use Playwright's CSS syntax, so `>` and attribute selectors work as expected. Playwright's `role=` and `text=` engines also work, for example `role=textbox[name="Quick search"]` for the search field, whose name comes from `aria-labelledby`, or `text=Support` for the sidebar link, which is useful when a component has no stable class or id.

Scope `html` and `text` to the element that holds the answer. A whole-page `html` or `text` response can run to hundreds of kilobytes, which buries the useful part and spends context; a component selector usually returns a few hundred characters. When the location is not obvious, use `count` or `measure` first to find the container, and keep `limit` low for lists.

When the question really is about the whole document, use `html` with `selector: "html"` and `mode: "outer"`, raising `maxLength` past its 4000-character default. This is the live DOM after scripts run, not the original server response, and `outerHTML` leaves out the doctype; use `eval` when the doctype or the bytes as delivered matter.

A failed action is reported with its error and the remaining actions still run, which makes one plan with several probes safe to send. The script never edits site files; `eval` changes only the page inside the browser session.

## Examples

Measure the top bar and the search field in one run:

```json
{
  "url": "/en/cmd/",
  "actions": [
    { "type": "measure", "selector": "#top_nav" },
    { "type": "measure", "selector": "#top_nav nav a", "limit": 3 },
    { "type": "styles", "selector": "#top_nav nav", "properties": ["height", "background-color"], "limit": 1 },
    { "type": "focus", "selector": "#searchbox input" },
    { "type": "styles", "selector": "#searchbox input", "properties": ["height", "border-color"] }
  ]
}
```

Check one component at two widths in a single run. `viewport` resizes the page in place, so the second measurement sees the same page state at a different width rather than a fresh load. It moves the pointer back onto the element the plan hovered or clicked last, because the old mouse position no longer sits on it after a resize; the result reports `rehovered`, or `rehoverFailed` when the element is no longer reachable at the new width. The navigation rail is `#sidebar > nav`. It switches at 48rem (768px): above that the nav is a fixed 256px rail, and below that it is a 288px sheet. A closed sheet is translated off-screen but still rendered, so the narrow measurement reports a negative `x` rather than a hidden element:

```json
{
  "url": "/en/cmd/",
  "actions": [
    { "type": "measure", "selector": "#sidebar > nav" },
    { "type": "viewport", "width": 375, "height": 800 },
    { "type": "measure", "selector": "#sidebar > nav" }
  ]
}
```

Read visible text and link targets for a section. The page content sits in `main.body`; it is the only `<main>` element, so scope content selectors to `.body`:

```json
{
  "url": "/en/support/",
  "actions": [
    { "type": "text", "selector": ".body h1" },
    { "type": "text", "selector": ".body li", "limit": 10 },
    { "type": "attr", "selector": ".body a", "names": ["href"], "limit": 10 }
  ]
}
```

Open the language menu, then read only the links the browser is showing. The menu is a Basecoat dropdown menu: hovering or clicking `#languageDropdown-title` sets `aria-expanded="true"` on it and reveals `#languageDropdown-menu`. Its links are in the DOM but hidden until then, and the panel fades in over 150 ms, so add a short `wait` when a read depends on the panel being visible; `visibleOnly` keeps a closed menu from adding them to the answer:

```json
{
  "url": "/ja/cmd/",
  "actions": [
    { "type": "click", "selector": "#languageDropdown-title" },
    { "type": "wait", "ms": 300 },
    { "type": "text", "selector": "#languageDropdown-menu a", "visibleOnly": true }
  ]
}
```

Use `eval` for geometry that has no dedicated action, such as the element painted at a point or overflow:

```json
{
  "url": "/en/cmd/",
  "actions": [
    { "type": "eval", "expression": "(() => { const r = document.getElementById('top_nav').getBoundingClientRect(); return document.elementFromPoint(r.x + 2, r.y + 2)?.className; })()" },
    { "type": "eval", "expression": "({ scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth })" }
  ]
}
```

When a screenshot is the only way to answer, clip it to the component:

```json
{
  "url": "/en/cmd/",
  "actions": [
    { "type": "focus", "selector": "#searchbox input" },
    { "type": "screenshot", "selector": "#top_nav" }
  ]
}
```

Omitting `path` writes to `%TEMP%\playwright-check\screenshots\` with a timestamped name; the result gives the path to read.

## Dev server

The skill measures its own dev server on `http://127.0.0.1:4330`, never the `bun run dev` on 4321 that a developer keeps open in a browser, so a check can neither disturb that server nor be misled by it. The server starts with `--ignore-lock`, which Astro requires before it will run a second server for the same repository. The dev toolbar is disabled site-wide in `astro.config.ts`, so every console error belongs to site code.

The first check pays a cold start of roughly 10 to 20 seconds, which is the same cost the developer's own server pays. Later checks reuse the running server and finish in about half a second. The log is `%TEMP%\playwright-check\dev-server.log`.

Stop the server with `bun .claude/skills/playwright-check/scripts/probe.ts --stop` once you believe no further check is coming, and keep it running when you expect to measure again shortly; a stop makes the next run pay the cold start again. `bun run astro dev stop` would stop the developer's server instead, because this one started with `--ignore-lock`. Set `baseUrl` in the plan to measure a different server, such as the one on 4321.

## Interpreting results

- Hidden elements still match selectors and answer reads, so use `visibleOnly`, a scoped selector, or the `visible` flag from `measure` to tell one from a missing element.
- `page.viewport` is the size the page loaded at, so it matches the plan even after a `viewport` action. When a `viewport` action changed the size, `page.finalViewport` reports the last one.
- `styles` reports the computed value after the cascade, so it answers questions about theme tokens without tracing the stylesheet.
- A selector read that matched nothing adds a `note`. So does a `visibleOnly` read whose matches are all hidden; in that case `matches` still counts them and `visibleMatches` is zero. A note usually means the selector is wrong or the state is wrong, not that the element is missing, and since the run often exists to settle exactly that question, check the selector or the component source before drawing a conclusion.
- `console`, `pageErrors`, and `failedRequests` are always collected. Mention any error a change introduced, because the site's integration test treats browser errors as failures.
