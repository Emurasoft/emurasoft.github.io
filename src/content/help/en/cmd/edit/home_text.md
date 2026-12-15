# Home or Start of Text command

## Summary

Moves the cursor to the first non-whitespace character of the current line.

## Description

Moves the cursor to the start of the current line. This command ignores any white space
at the beginning of the current line, and places the cursor next to the
first non-white space character. If the cursor is already there, this command moves the cursor to the start of the line.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Move Cursor Horizontally**
\>  **Home or Start of Text**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: HOME
- Default Keyboard Shortcut (Mac): Home

## Plug-in Command ID

```
EEID_HOME_TEXT (4296)
```

## Macros

### \[JavaScript\]

```javascript
document.selection.StartOfLine(false,eeLineView | eeLineHomeText);
```

### \[VBScript\]

```vbscript
document.selection.StartOfLine false,eeLineView Or eeLineHomeText
```
