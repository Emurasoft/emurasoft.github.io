# WebBar Object

This object is the Web Browser of EmEditor. To use it, write `WebBar`. A V8 macro can also read the contents of a page, with the `onLoad` function and the `web` object. See [Read a Web Page (Tutorial)](../tutorial/tutorial_webpage).

## Properties

| Property | Description |
| --- | --- |
| [`scrollX`](scrollx) | Returns the horizontal position of the scroll bar. |
| [`scrollY`](scrolly) | Returns the vertical position of the scroll bar. |
| [`Visible`](visible) | Shows or hides the Web Browser. |

## Methods

| Method | Description |
| --- | --- |
| [`Open`](open) | Opens a web site of the specified URL. |
| [`scrollBy`](scrollby) | Scrolls the window by the specified relative amount. |
| [`scrollTo`](scrollto) | Scrolls the window to the specified position. |
| [`SetFocus`](set_focus) | Sets the keyboard focus to the Web Browser. |

## Examples

### \[JavaScript\]

```javascript
WebBar.Open( "https://www.emeditor.com/" );
WebBar.SetFocus();
```

### \[VBScript\]

```vbscript
WebBar.Open "https://www.emeditor.com/"
WebBar.SetFocus
```

## Version

Supported on EmEditor Professional Version 23.0 or later.

```{toctree}
:hidden:
:maxdepth: 1
scrollx
scrolly
visible
open
scrollby
scrollto
set_focus
```
