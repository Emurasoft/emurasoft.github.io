# Tab or Increase Line Indent command

## Summary

Inserts a tab character, or increases the line indent.

## Description

Inserts a tab character at the cursor. If multiple lines are selected, this command increases the line indent of the selected lines, the same as the [**Increase Line Indent** command](../convert/indent). In cell selection mode of a CSV document, this command moves the cursor to the next cell.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Move Cursor Horizontally** \> **Insert Tab/Increase Line Indent**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: TAB
- Default Keyboard Shortcut (Mac): ⇥

## Plug-in Command ID

```
EEID_TAB (4188)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4188);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4188
```
