# Add Next Occurrence command

## Summary

Adds the next occurrence of the specified text to the selection.

## Description

Adds the next occurrence of the specified text to the selection. The specified text is the selected text, or the word at the cursor if no text is selected. This command is available only when multiple selections are enabled.

## How to Run

- Default Menu: **Search** \> **Add Next Occurrence**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Add Next Occurrence**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: CTRL+R
- Default Shortcut Key (Mac): ⌘R

## Plug-in Command ID

```
EEID_ADD_NEXT_OCCURRENCE (4604)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4604);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4604
```
