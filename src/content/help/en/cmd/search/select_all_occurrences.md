# Select All Occurrences command

## Summary

Selects all occurrences of the specified text.

## Description

Selects all the occurrences of the specified text in the current document. The specified text is the selected text, or the word at the cursor if no text is selected. This command is available only when multiple selections are enabled.

## How to Run

- Default Menu: **Search** \> **Select All Occurrences**
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Select All Occurrences**
- Toolbar: ![Select All Occurrences](../../images/select_all_occurrences.webp)
- Status Bar: None
- Default Shortcut Key: CTRL+Shift+A
- Default Shortcut Key (Mac): ⇧⌘A

## Plug-in Command ID

```
EEID_SELECT_ALL_OCCURRENCES (4603)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4603);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4603
```
