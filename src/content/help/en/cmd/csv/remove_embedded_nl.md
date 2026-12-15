# Remove Embedded Newlines command
## Summary

Removes embedded newline characters in CSV documents.

## Description

Removes embedded newlines in CSV documents. This command is not available if the **Use an escape character** check box is selected for the CSV format on the [**CSV Formats** page](../../dlg/customize/csv/index) of the **Customize** dialog box.

If the Shift key is held down when this command is selected in a menu, the command runs in all documents in the group. While the Shift key is held down, the menu shows "(All Documents in Group)" after the command name.

## How to Run

- Default Menu: **CSV** \> **Advanced** \>
**Remove Embedded Newlines**
- [All Commands](../tools/all_commands): **CSV** \> **Advanced** \>
**Remove Embedded Newlines**
- Toolbar: ![CSV Converter toolbar button](../../images/convert_to.webp) \+ **Remove Embedded Newlines**
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_REMOVE_EMBEDDED_NL (3922)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3922);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3922
```
