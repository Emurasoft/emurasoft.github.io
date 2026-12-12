# Close Tab command

## Summary

Closes the selected tab.

## Description

This command closes the selected tab.

If the Shift key is held down when this command is selected in a menu, all documents are closed, as with the [**Close All** command](exit_all). While the Shift key is held down, the menu shows "(All Documents)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Close** \> **Close Tab**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_CLOSE_TAB (23246)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23246);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23246
```
