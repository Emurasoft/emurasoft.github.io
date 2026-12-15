# Toggle Bookmark command

## Summary

Toggles a bookmark on the current line.

## Description

Sets a bookmark on the current line if not already set, or resets the bookmark if
set.

If text is selected, this command toggles the bookmark of each selected line separately, including all selections of a multiple selection and the lines of selected cells. Lines hidden by a filter are not changed.

## How to Run

- Default Menu: **Bookmarks** \> **Toggle Bookmark**
- [All Commands](../tools/all_commands): **Bookmarks** \> **Toggle Bookmark**
- Toolbar: ![Toggle Bookmark](../../images/bookmarktoggle.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+F2 or Ctrl+K, K
- Default Keyboard Shortcut (Mac): ⌘F2

## Plug-in Command ID

```
EEID_BOOKMARK_TOGGLE (4320)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4320);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4320
```
