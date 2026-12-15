# Online Help command {{win}}
## Summary

Selects online help as the help to display.

## Description

Selects online help as the help that EmEditor displays. This command is checked when online help is selected. An Internet connection is required to view online help. This command is equivalent to selecting **Online help (Internet connection required)** on the [**Help** page](../../dlg/customize/help/index) of the **Customize** dialog box.

## How to Run

- Default Menu: **Help** \> **Preference** \> **Online Help**
- [All Commands](../tools/all_commands): **Help** \> **Preference** \> **Online Help**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HELP_INTERNET (3932)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3932);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3932
```
