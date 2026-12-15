# New File, Paste in Quotes and Newline Characters command

## Summary

Creates a new file and inserts the contents of the Clipboard with the quote character at the start of each line and newline characters at the wrap points.

## Description

This command is equivalent to the [**New Text** command](file_new) followed by the [**Paste in Quotes and Newline Characters** command](../edit/paste_prefix_return).

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **New** \> **New File, Paste in Quotes and Newline Characters**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_NEW_PASTE_PREFIX_RETURN (4272)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4272);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4272
```
