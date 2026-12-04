# Find Next command

## Summary

Finds the next occurrence.

## Description

Finds the next occurrence of the previously searched string, with the same
options.

## How to Run

- Default Menu: **Search** \> **Next**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Next**
- Toolbar: ![Find Next](../../images/editrepeat.webp)
- Status Bar: None
- Default Shortcut Key: F3

## Plug-in Command ID

```
EEID_EDIT_REPEAT (4202)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatNext);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatNext
```
