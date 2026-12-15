# Delete Columns command

## Summary

Deletes the selected columns or the current column.

## Description

Deletes the selected columns or the current column. This command is available only in CSV mode or Binary (Hexadecimal View), and is not available if the document is read-only or narrowing is set.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Columns**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DELETE_COLUMN (3962)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3962);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3962
```
