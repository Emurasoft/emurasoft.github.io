# Format Selection command {{win}}

## Summary

Formats the selection using the Language Server Protocol.

## Description

Formats the selection using the Language Server Protocol.

This command is available only when a language server that supports formatting is enabled for the current configuration.

## How to Run

- Default Menu: **Convert** \> **Format**
- [All Commands](../tools/all_commands): **Convert** \> **Format Selection**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: Ctrl+K, F

## Plug-in Command ID

```
EEID_FORMAT_SELECTION (23245)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23245);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23245
```
