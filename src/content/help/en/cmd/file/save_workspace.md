# Save Default Workspace command

## Summary

Saves the default workspace.

## Description

This command saves the full path names, the cursor positions, and other
settings of all currently open documents in EmEditor. The
[**Restore Default Workspace** command](load_workspace) will
restore the positions and settings saved by this command.

By default, this command saves the documents on the current virtual desktop. If the Shift key is held down when this command is selected in a menu, the documents on all virtual desktops are saved. While the Shift key is held down, the menu shows "(All Desktops)" after the command name. The default shortcut key CTRL+SHIFT+0 includes the Shift key, so it saves the documents on all virtual desktops.

## How to Run

- Default Menu: **File** \> **Workspace** \> **Save Default Workspace**
- [All Commands](../tools/all_commands): **File** \> **Workspace**
\> **Save Default Workspace**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: CTRL+SHIFT+0
- Default Shortcut Key (Mac): ⌃⌘S

## Plug-in Command ID

```
EEID_SAVE_WORKSPACE (4330)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4330);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4330
```
