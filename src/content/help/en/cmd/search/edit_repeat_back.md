# Find Previous command

## Summary

Finds the previous occurrence.

## Description

Finds the previous occurrence of the previously searched string, with the
same options.

## How to Run

- Default Menu: **Search** \> **Previous**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Previous**
- Toolbar:
![Find Previous](../../images/editrepeatback.webp)
- Status Bar: None
- Default Shortcut Key: SHIFT+F3

## Plug-in Command ID

```
EEID_EDIT_REPEAT_BACK (4203)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.FindRepeat(eeFindRepeatPrevious);
```

### \[VBScript\]

```vbscript
document.selection.FindRepeat eeFindRepeatPrevious
```
