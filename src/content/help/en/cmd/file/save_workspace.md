# Save Default Workspace command

## Summary

Saves the default workspace.

## Description

This command saves the full path names, the cursor positions, and other
settings of all currently open documents in EmEditor. The
[**Restore Default Workspace** command](load_workspace) will
restore the positions and settings saved by this command.

## How to Run

- Default Menu: **File** \> **Workspace** \> **Save Default Workspace**
- [All Commands](../tools/all_commands): **File** \> **Workspace**
\> **Save Default Workspace**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: CTRL+SHIFT+0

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
