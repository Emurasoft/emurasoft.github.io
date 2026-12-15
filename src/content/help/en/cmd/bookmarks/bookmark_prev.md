# Previous Bookmark in This Group command

## Summary

Goes to the previous bookmark in this group.

## Description

Moves the cursor to the previous bookmark in this group. If no bookmark exists before
the cursor in the current document, this command will go to the last bookmark in the
previous document that contains bookmarks, wrapping around to the last document of the group. If only one document contains bookmarks, it will go
straight to the last bookmark of that document.

## How to Run

- Default Menu: **Bookmarks** \> **This Group** \> **Previous Bookmark**
- [All Commands](../tools/all_commands): **Bookmarks** \> **This Group** \> **Previous Bookmark**
- Toolbar: ![Previous Bookmark in Group](../../images/bookmarkprev.webp)
- Status Bar: None
- Default Keyboard Shortcut: SHIFT+F2
- Default Keyboard Shortcut (Mac): ⇧F2

## Plug-in Command ID

```
EEID_BOOKMARK_PREV (4322)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4322);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4322
```
