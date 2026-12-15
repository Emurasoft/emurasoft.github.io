# Filter in Column command

## Summary

Filters the current column using the selected text or the word at the cursor.

## Description

Filters the document in the current column with the selected text or the word at cursor. If no text is selected and there is no word at the cursor, the contents of the current cell are used. This command is available only in CSV mode.

If the Shift key is held down when this command is selected, the current filter conditions are kept, and the new condition is added to them. While the Shift key is held down, the menu shows "(Add Condition)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Advanced**
\> **Filter in Column**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_FILTER_COLUMN (3983)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3983);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3983
```
