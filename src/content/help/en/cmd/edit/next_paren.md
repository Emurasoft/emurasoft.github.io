# Find Matching Parenthesis/Bracket command

## Summary

Moves the cursor to the matching parenthesis/bracket.

## Description

When the cursor is placed at a parenthesis or bracket, this command will
move the cursor to the corresponding parenthesis or bracket. If the cursor is outside of the area bounded by the parentheses or brackets, it will be placed outside at the corresponding
parenthesis/bracket. If it is inside of the area bounded by the parentheses/brackets, it will be placed inside at the corresponding parenthesis/bracket.

If the cursor is not placed at a parenthesis or bracket, this command moves the cursor to a parenthesis or bracket that encloses the cursor.

## How to Run

- Default Menu: **Search** \> **Find Matching Parenthesis/Bracket**
- [All Commands](../tools/all_commands): **Edit** \> **Move Cursor Horizontally** \> **Find Matching Parenthesis/Bracket**
- Toolbar: ![Find Matching Parenthesis/Bracket](../../images/nextparen.webp)
- Status Bar: None
- Default Keyboard Shortcut: CTRL+\]
- Default Keyboard Shortcut (Mac): ⌃]

## Plug-in Command ID

```
EEID_NEXT_PAREN (4276)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.GoToBrace(false);
```

### \[VBScript\]

```vbscript
document.selection.GoToBrace false
```
