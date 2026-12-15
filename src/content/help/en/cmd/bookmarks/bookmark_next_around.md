# Next Bookmark in This Document (Around) command

## Summary

Goes to the next bookmark in this document, or to the first bookmark if none is found.

## Description

Goes to the next bookmark in this document, or goes to the first bookmark in this document if not found. When the search wraps around, the message "Reached the end of the document." appears; if **Prompt when the end of the document is reached** is selected on the [**Search** page](../../dlg/customize/search/index) of the **Customize** dialog box, it appears in a prompt, and canceling the prompt stops the command without moving the cursor.

## How to Run

- Default Menu: **Bookmarks** \> **Next Bookmark (Around)**
- [All Commands](../tools/all_commands): **Bookmarks** \> **Next Bookmark (Around)**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_BOOKMARK_NEXT_AROUND (3999)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3999);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3999
```
