# Uncomment command

## Summary

Uncomments the selection or the current line.

## Description

Removes the line comment marks at the beginning of each selected line. If there is no selection, this command removes the line comment mark at the current line. If the selection starts or ends in the middle of a line, this command removes the block comment marks (for example, `/*` and `*/`) at the beginning and end of the selection. With a vertical selection or multiple selections, each selection is uncommented separately.

This command is available only when the current configuration defines comment marks, or uses HTML syntax.

## How to Run

- Default Menu: **Convert** \> **Uncomment**
- [All Commands](../tools/all_commands): **Convert** \> **Uncomment**
- Toolbar: ![Uncomment button](../../images/edituncomment.webp)
- Status Bar: None
- Default Keyboard Shortcut: Ctrl+K, U

## Plug-in Command ID

```
EEID_EDIT_UNCOMMENT (4372)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4372);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4372
```
