# Join Lines command

## Summary

Joins lines by removing newline characters and inserting spaces at the end of each line.

## Description

Removes newline characters at wrap points in the selection. Similar to [**Remove Newline Characters** command](delete_cr_wrap), but this command inserts a space at each line at wrap points.

## How to Run

- Default Menu: **Convert** \> **Join Lines**
- [All Commands](../tools/all_commands): **Convert** \> **Join Lines**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_JOIN_LINES (4378)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.Format(eeFormatJoinLines);
```

### \[VBScript\]

```vbscript
document.selection.Format eeFormatJoinLines
```
