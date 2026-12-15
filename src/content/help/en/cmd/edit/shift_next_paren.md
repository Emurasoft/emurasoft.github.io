# Matching Parenthesis/Bracket Extend command

## Summary

Extends the selection to the matching parenthesis/bracket.

## Description

When the cursor is placed at an opening/closing parenthesis or bracket, this
command will extend the selection to the corresponding closing/opening bracket.

If the cursor is not placed at a parenthesis or bracket, this command extends the selection to a parenthesis or bracket that encloses the cursor.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Extend Selection** \> **Matching Parenthesis/Bracket Extend**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+SHIFT+\]
- Default Keyboard Shortcut (Mac): ⌃⇧]

## Plug-in Command ID

```
EEID_SHIFT_NEXT_PAREN (4277)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.GoToBrace(true);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace true
```
