# Set Word to Find command

## Summary

Sets the current word or selection as the find string.

## Description

Sets the selected text, or the word at the cursor position if no text is selected, to the query string for the [**Find Next** command](edit_repeat).  After running this command, if you
select the [**Find Next** command](edit_repeat), it will
immediately find the next instances of the word specified with this command. If
**Last used value** is selected in the menu displayed upon clicking the **\>** button, the [**Find** dialog box](../../dlg/find/index)
will display the word specified by this command as default.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Search** \> **Find/Replace** \> **Set Word to Find**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_RETRIEVE_FIND_TEXT (4325)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4325);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4325
```
