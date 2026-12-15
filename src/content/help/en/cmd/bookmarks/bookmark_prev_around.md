# Previous Bookmark in This Document (Around) command

## Summary

Goes to the previous bookmark in this document, or to the last bookmark if none is found.

## Description

Goes to the previous bookmark in this document, or goes to the last bookmark in this document if not found. When the search wraps around, the message "Reached the beginning of the document." appears; if **Prompt when the end of the document is reached** is selected on the [**Search** page](../../dlg/customize/search/index) of the **Customize** dialog box, it appears in a prompt, and canceling the prompt stops the command without moving the cursor.

## How to Run

- Default Menu: **Bookmarks** \> **Previous Bookmark (Around)**
- [All Commands](../tools/all_commands): **Bookmarks** \> **Previous Bookmark (Around)**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_BOOKMARK_PREV_AROUND (4000)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4000);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4000
```
