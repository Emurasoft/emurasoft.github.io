# Remove Leading Spaces command

## Summary

Removes leading spaces, tabs, and full-width spaces in the selection.

## Description

Removes leading spaces, tabs, and full-width spaces in the selection.

If there is no selection, EmEditor asks whether to select the entire document.

## How to Run

- Default Menu: **Convert** \> **Remove Leading Spaces**
- [All Commands](../tools/all_commands): **Convert** \> **Remove Leading Spaces**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_SEL_TRIM_LEFT (4015)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4015);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4015
```
