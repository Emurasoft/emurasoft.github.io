# Print Now command

## Summary

Prints the current file on the default printer without prompting for options.

## Description

This command immediately prints the document without displaying the **Print** dialog box. The printer to use for printing is the default printer
set in **Devices and Printers (Windows 8, 7, and Vista), Printers and Faxes (WinXP)** or **Printers (Win98 / ME)** in the Control Panel.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **File** \> **Print** \> **Print Now**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_FILE_PRINT_DIRECT (4115)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4115);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4115
```
