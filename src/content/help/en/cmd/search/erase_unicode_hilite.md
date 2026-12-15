# Clear Unicode Highlight command

## Summary

Clears highlights marking Unicode characters that cannot be converted to the selected encoding.

## Description

Clears the highlight of Unicode characters that cannot be converted to the encoding checked by the
[**Find Next Warning Character/Unicode** command](find_next_unicode), the [**Find Previous Warning Character/Unicode** command](find_prev_unicode),
or a canceled save. This command does not change the encoding used to save the file, and does not clear the highlight of warning characters.

## How to Run

- Default Menu: **Search** \> **Clear Unicode Highlight**
- [All Commands](../tools/all_commands): **Search** \> **Unicode** \> **Clear Unicode Highlight**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: ALT+F9
- Default Shortcut Key (Mac): ⌥F9

## Plug-in Command ID

```
EEID_ERASE_UNICODE_HILITE (4377)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4377);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4377
```
