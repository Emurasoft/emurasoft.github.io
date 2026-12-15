# Delete Left Word command

## Summary

Deletes the word to the left of the cursor.

## Description

Deletes text from the cursor position to the position where the [**Word Left** command](left_word) would move the cursor.
If text is selected, this command deletes the selection.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Delete**
\> **Delete Left Word**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: CTRL+BACKSPACE
- Default Keyboard Shortcut (Mac): ⌥⌫

## Plug-in Command ID

```
EEID_DELETE_LEFT_WORD (4280)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.WordLeft(true,1);
document.selection.Delete(1);
```

### \[VBScript\]

```vbscript
document.selection.WordLeft true,1
document.selection.Delete 1
```
