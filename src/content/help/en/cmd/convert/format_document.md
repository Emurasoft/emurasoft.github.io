# Format Document command

## Summary

Formats the entire document using the Language Server Protocol.

## Description

Formats the entire document using the Language Server Protocol.

This command is available only when a language server that supports formatting is enabled for the current configuration.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Convert** \> **Format Document**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: Ctrl+K, D

## Plug-in Command ID

```
EEID_FORMAT_DOCUMENT (23244)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(23244);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 23244
```
