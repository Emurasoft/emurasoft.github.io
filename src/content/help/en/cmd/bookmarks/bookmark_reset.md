# Reset Bookmark command

## Summary

Clears the bookmark on the current line.

## Description

Clears the bookmark on the current line.

If text is selected, this command clears the bookmarks of every selected line, including all selections of a multiple selection and the lines of selected cells. Lines hidden by a filter are not changed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Bookmarks** \> **Reset Bookmark**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_BOOKMARK_RESET (4354)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.ClearBookmark();
```

### \[VBScript\]

```vbscript
document.selection.ClearBookmark
```
