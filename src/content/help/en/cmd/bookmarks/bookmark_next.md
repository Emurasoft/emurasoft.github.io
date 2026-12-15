# Next Bookmark in This Group command

## Summary

Goes to the next bookmark in this group.

## Description

Moves the cursor to the next bookmark in this group. If no bookmark exists after
the cursor in the current document, this command will go to the first bookmark in the next
document that contains bookmarks, wrapping around to the first document of the group. If only one document contains bookmarks, it will go straight to
the first bookmark of that document.

## How to Run

- Default Menu: **Bookmarks** \> **This Group** \> **Next Bookmark**
- [All Commands](../tools/all_commands): **Bookmarks** \> **This Group** \> **Next Bookmark**
- Toolbar: ![Next Bookmark in Group](../../images/bookmarknext.webp)
- Status Bar: None
- Default Keyboard Shortcut: F2
- Default Keyboard Shortcut (Mac): F2

## Plug-in Command ID

```
EEID_BOOKMARK_NEXT (4321)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4321);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4321
```
