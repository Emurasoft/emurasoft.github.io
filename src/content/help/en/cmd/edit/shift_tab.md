# Tab Left or Decrease Line Indent command

## Summary

Moves the cursor one tab stop to the left, or decreases the line indent.

## Description

Moves the cursor to the previous tab stop. If text is selected, this command decreases the line indent of the selected lines, the same as the [**Decrease Line Indent** command](../convert/unindent). In cell selection mode of a CSV document, this command moves the cursor to the previous cell.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Move Cursor Horizontally** \> **Reverse Tab/Decrease Line Indent**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None
- Default Keyboard Shortcut (Mac): ⇧⇥

## Plug-in Command ID

```
EEID_SHIFT_TAB (4189)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4189);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4189
```
