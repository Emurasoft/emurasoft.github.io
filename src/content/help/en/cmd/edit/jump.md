# Jump command

## Summary

Jumps to a specified line.

## Description

This command displays the [**Jump** dialog box](../../dlg/jump/index). Specify a line number in the dialog box, and the document will jump to the line
specified.

## How to Run

- Default Menu: **Edit** \> **Jump**
- [All Commands](../tools/all_commands): **Edit** \> **Advanced**
\> **Jump**
- Toolbar: ![Jump button](../../images/jump.webp)
- Status Bar: Double-click on the line and column numbers or the file position
- Default Keyboard Shortcut: CTRL+G
- Default Keyboard Shortcut (Mac): ⌘L

## Plug-in Command ID

```
EEID_JUMP (4139)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4139);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4139
```
