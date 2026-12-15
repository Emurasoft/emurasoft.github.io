# Replace Next command

## Summary

Replaces the next occurrence and then finds the next one.

## Description

Replaces the next occurrence of the previously searched string with the previous replacement string, with the same
options, and then finds the next occurrence. The search does not wrap around to the beginning of the document. This command is not available for a read-only document.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Replace Next**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_REPLACE_NEXT (4447)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4447);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4447
```
