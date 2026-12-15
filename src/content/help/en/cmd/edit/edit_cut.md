# Cut command

## Summary

Cuts the selection, or cuts the current line, to the Clipboard.

## Description

Cuts the selected text and moves it to the Clipboard. If no text is selected, this command cuts the current line. After this command, you can place the selection by moving the cursor to a different location and run the [**Paste** command](edit_paste).

## How to Run

- Default Menu: **Edit** \> **Cut**
- [All Commands](../tools/all_commands): **Edit** \> **Cut**
\> **Cut**
- Toolbar: ![Cut button](../../images/cut.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+X or SHIFT+DELETE
- Default Keyboard Shortcut (Mac): ⌘X

## Plug-in Command ID

```
EEID_EDIT_CUT (4126)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Cut();
```

### \[VBScript\]

```vbscript
document.selection.Cut
```
