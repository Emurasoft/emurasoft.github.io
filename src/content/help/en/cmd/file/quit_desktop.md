# Close All without Saving (Current Desktop Only) command

## Summary

Closes all open files without saving in the current virtual desktop.

## Description

Closes all open files without saving in the current virtual desktop. All changes will be discarded. The default workspace saved by the [**Save Default Workspace** command](save_workspace) is also erased.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Close**
\> **Close All without Saving (Current Desktop Only)**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_QUIT_DESKTOP (3936)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3936);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3936
```
