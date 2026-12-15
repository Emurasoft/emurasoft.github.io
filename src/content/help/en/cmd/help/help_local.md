# Local Help command {{win}}

## Summary

Selects local help as the help to display.

## Description

Selects local help as the help that EmEditor displays. This command is checked when local help is selected. The help file must be installed to view local help. This command is equivalent to selecting **Local help (requires the help file to be installed)** on the [**Help** page](../../dlg/customize/help/index) of the **Customize** dialog box.

## How to Run

- Default Menu: **Help** \> **Preference** \> **Local Help**
- [All Commands](../tools/all_commands): **Help** \> **Preference** \> **Local Help**
- Toolbar: None
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HELP_LOCAL (3933)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3933);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3933
```
