# Save and Close command

## Summary

Saves and closes the current file.

## Description

Saves the changes to, and closes the current document.

If the Shift key is held down when this command is selected in a menu, the documents in all windows are saved and closed, as with the [**Save and Close All** command](save_exit_all). While the Shift key is held down, the menu shows "(All Windows)" after the command name.

## How to Run

- Default Menu: **File** \> **Save and Close**
- [All Commands](../tools/all_commands): **File** \> **Close**
\> **Save and Close**
- Toolbar: ![Save and Close](../../images/filesaveexit.webp)
- Status Bar: None
- Default Shortcut Key: CTRL+E
- Default Shortcut Key (Mac): ⌃⌘W

## Plug-in Command ID

```
EEID_FILE_SAVE_EXIT (4116)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4116);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4116
```
