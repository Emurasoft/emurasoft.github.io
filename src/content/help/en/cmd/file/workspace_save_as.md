# Save Workspace As command

## Summary

Saves the workspace with a new file name.

## Description

This command saves the full path names, the cursor positions, and other
settings of all currently open documents in EmEditor into a new workspace file. The [**Open Workspace** command](workspace_open) will
restore the positions and settings saved by this command.

By default, this command saves the documents on the current virtual desktop. If the Shift key is held down when this command is selected in a menu, the documents on all virtual desktops are saved. While the Shift key is held down, the menu shows "(All Desktops)" after the command name.

## How to Run

- Default Menu: **File** \> **Workspace** \> **Save Workspace As**
- [All Commands](../tools/all_commands): **File** \> **Workspace**
\> **Save Workspace As**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_WORKSPACE_SAVE_AS (3925)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3925);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3925
```
