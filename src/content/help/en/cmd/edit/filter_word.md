# Filter with Selection or Word at the Cursor command
## Summary

Filters the document using the selected text or the word at the cursor.

## Description

Filters the document with the selected text or the word at cursor.

If the Shift key is held down when this command is selected, the current filter conditions are kept, and the new condition is added to them. While the Shift key is held down, the menu shows "(Add Condition)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Advanced**
\> **Filter**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_FILTER_WORD (3929)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3929);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3929
```
