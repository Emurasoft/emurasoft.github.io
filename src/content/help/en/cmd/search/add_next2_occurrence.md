# Add Second Next Occurrence command

## Summary

Adds the next occurrence after that of the specified text to the selection.

## Description

Adds the occurrence after the next occurrence of the specified text to the selection. The specified text is the selected text, or the word at the cursor if no text is selected. This command is available only when multiple selections are enabled.

## How to Run

- Default Menu: **Search** \> **Add Second Next Occurrence**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Add Second Next Occurrence**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_ADD_NEXT2_OCCURRENCE (4605)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4605);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4605
```
