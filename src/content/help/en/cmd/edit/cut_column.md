# Cut Columns command

## Summary

Cuts the selected columns or the current column to the Clipboard.

## Description

Cuts the selected columns or the current column and moves them to the Clipboard. This command is available only in CSV mode or Binary (Hexadecimal View), and is not available if the document is read-only or narrowing is set.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Cut** \> **Cut Columns**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CUT_COLUMN (3963)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3963);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3963
```
