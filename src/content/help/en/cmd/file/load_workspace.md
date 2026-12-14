# Restore Default Workspace command

## Summary

Restores the saved default workspace.

## Description

This command restores the full path names, the cursor positions, and other settings of all currently open documents in EmEditor to a previously saved
state set by the [**Save Default Workspace** command](save_workspace).

If the Ctrl key is held down when this command is selected in a menu, the documents that are already open stay open, and the documents of the workspace are added to them. While the Ctrl key is held down, the menu shows "(Keep Open Documents)" after the command name.

## How to Run

- Default Menu: **File** \> **Workspace** \> **Restore Default Workspace**
- [All Commands](../tools/all_commands): **File** \> **Workspace**
\> **Restore Default Workspace**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: ALT+0
- Default Shortcut Key (Mac): ⌥⌘0

## Plug-in Command ID

```
EEID_LOAD_WORKSPACE (4329)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4329);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4329
```
