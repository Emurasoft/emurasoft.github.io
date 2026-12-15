# Reset All Settings command
## Summary

Resets all EmEditor settings and restarts EmEditor.

## Description

Resets all EmEditor settings and restarts EmEditor. After you confirm, EmEditor closes all documents, prompting you to save modified documents, and then restarts without restoring the workspace.

## How to Run

- Default Menu: **Tools**
\> **Reset All Settings**
- [All Commands](all_commands): **Tools**
\> **Reset All Settings**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_RESET_ALL (3860)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3860);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3860
```
