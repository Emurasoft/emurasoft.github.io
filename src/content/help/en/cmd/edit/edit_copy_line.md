# Copy Lines command

## Summary

Copies the selected lines or the current line to the Clipboard.

## Description

Copies the selected lines or one logical line of text at the cursor, and copies it to the Clipboard. This command does nothing if there are multiple selections. After this command, you can place the line(s) by moving the cursor to a
different location and running the [**Paste** command](edit_paste).

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Copy**
\> **Copy Lines**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_EDIT_COPY_LINE (4192)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4192);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4192
```
