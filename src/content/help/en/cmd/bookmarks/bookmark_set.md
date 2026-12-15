# Set Bookmark command

## Summary

Sets a bookmark on the current line.

## Description

Sets a bookmark on the current line.

If text is selected, this command sets a bookmark on every selected line, including all selections of a multiple selection and the lines of selected cells. Lines hidden by a filter are not changed.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Bookmarks** \> **Set Bookmark**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_BOOKMARK_SET (4353)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```
