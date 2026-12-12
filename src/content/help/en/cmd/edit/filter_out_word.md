# Filter Out command
## Summary

Filters the document by excluding the selected text or the word at the cursor.

## Description

Filters the document without the selected text or the word at cursor.

If the Shift key is held down when this command is selected, the current filter conditions are kept, and the new condition is added to them. While the Shift key is held down, the menu shows "(Add Condition)" after the command name.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Advanced**
\> **Filter Out**
- Toolbar: None
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_FILTER_OUT_WORD (3974)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3974);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3974
```
