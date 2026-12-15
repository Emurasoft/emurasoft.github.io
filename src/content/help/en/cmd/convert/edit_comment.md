# Comment command

## Summary

Comments out the selection or the current line.

## Description

Comments out the selection or the current line. If the selection covers whole lines, or if there is no selection, this command inserts the line comment mark (for example, `//`) at the beginning of each line. If the selection starts or ends in the middle of a line, or if the configuration has no line comment, this command inserts the block comment marks (for example, `/*` and `*/`) at the beginning and end of the selection. With a vertical selection or multiple selections, each selection is commented out separately.

This command is available only when the current configuration defines comment marks, or uses HTML syntax.

## How to Run

- Default Menu: **Convert** \> **Comment**
- [All Commands](../tools/all_commands): **Convert** \> **Comment**
- Toolbar: ![Comment button](../../images/editcomment.webp)
- Status Bar: None
- Default Keyboard Shortcut: Ctrl+K, C

## Plug-in Command ID

```
EEID_EDIT_COMMENT (4371)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4371);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4371
```
