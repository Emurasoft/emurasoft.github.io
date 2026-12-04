# Comment command

## Summary

Comments out the selection or the current line.

## Description

Comments out the selected area by inserting the comment marks at the beginning and end of the selection. If there is no selection, this command comments out the current line. This command does not apply to text-only
configurations.

## How to Run

- Default Menu: **Convert** \> **Comment**
- [All Commands](../tools/all_commands): **Convert** \> **Comment**
- Toolbar: ![Comment button](../../images/editcomment.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_EDIT_COMMENT (4371)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4371);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4371
```
