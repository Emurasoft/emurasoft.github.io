# Erase Default Workspace command

## Summary

Erases the default workspace.

## Description

This command erases the previously saved
state set by the [**Save Default Workspace** command](save_workspace). Before erasing, the prompt message "Are you sure you want to erase the current workspace?" appears.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Workspace**
\> **Erase Default Workspace**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_ERASE_WORKSPACE (4450)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4450);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4450
```
