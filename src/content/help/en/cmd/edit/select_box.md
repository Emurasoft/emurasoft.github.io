# Select Vertically command

## Summary

Toggles vertical selection mode.

## Description

Toggles column selection mode. This command allows you to highlight multiple
columns of characters with the keyboard.  Moving the cursor with the
arrow keys will expand or contract the selection. Selecting the
[**Copy** command](edit_copy) or the
[**Cut** command](edit_cut) will end column selection
mode.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection** \> **Select Vertically**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+Shift+F8

## Plug-in Command ID

```
EEID_SELECT_BOX (4155)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4155);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4155
```
