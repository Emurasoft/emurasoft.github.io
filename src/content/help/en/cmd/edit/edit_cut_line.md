# Cut Lines command

## Summary

Cuts the selected lines or the current line to the Clipboard.

## Description

Cuts the selected lines or one logical line at the cursor, and puts it on the Clipboard. After
this command, you can place the line by moving the cursor to a different location and running the [**Paste** command](edit_paste).

## How to Run

- Default Menu: **Edit** \> **Advanced** \> **Cut Lines**
- [All Commands](../tools/all_commands): **Edit** \> **Cut** \> **Cut Lines**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+L
- Default Keyboard Shortcut (Mac): ⌥⌘X

## Plug-in Command ID

```
EEID_EDIT_CUT_LINE (4193)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4193);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4193
```
