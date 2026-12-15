# Delete Left Line command

## Summary

Deletes text to the left of the cursor on the current line.

## Description

Deletes text from the cursor position to the beginning of the logical line. If text is selected, this command deletes text from the beginning of the logical line at the start of the selection to the end of the selection.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Left Line**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_DELETE_LEFT_LINE (4302)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4302);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4302
```
