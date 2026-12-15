# Close All without Saving command

## Summary

Closes all open files without saving.

## Description

This command closes all opened windows without saving. All changes will be discarded. The default workspace saved by the [**Save Default Workspace** command](save_workspace) is also erased.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Close**
\> **Close All without Saving**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_QUIT_ALL (4363)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4363);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4363
```
