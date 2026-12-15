# Copy All to Other command

## Summary

Copies all changes in this document to the other document.

## Description

Copies all changes in this document to the other document. After copying, the comparison ends and this document is closed.

This command is available only when the two documents are compared side by side in the same window. It is not available when the other document is read-only or when either document is in Fast View mode.

## How to Run

- Default Menu: **Compare** \> **Copy All to Other**
- [All Commands](../tools/all_commands): **Compare** \> **Copy All to Other**
- Toolbar: ![Copy All to Other](../../images/copy_all_to_other.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_COPY_ALL_TO_OTHER (23248)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23248);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23248
```
