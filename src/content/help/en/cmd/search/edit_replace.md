# Replace command

## Summary

Replaces text.

## Description

Replaces a specified string with another specified string. This command
displays the [**Replace** dialog box](../../dlg/replace/index).
Specifying a string to find, a string to replace with, and other options
will start replacing the specified string.

## How to Run

- Default Menu: **Search** \> **Replace**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Replace**
- Toolbar: ![Replace](../../images/edit_replace.webp)
- Status Bar: None
- Default Shortcut Key: CTRL+H
- Default Shortcut Key (Mac): ⌥⌘F

## Plug-in Command ID

```
EEID_EDIT_REPLACE (4201)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4201);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4201
```
