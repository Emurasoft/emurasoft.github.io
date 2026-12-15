# Syntax Check command

## Summary

Checks the syntax of the current document and shows the results.

## Description

Checks the syntax of the current document and shows the results in the Syntax Checker. This command is available only if the **Enable syntax check** check box is checked on the [**Syntax Check** page](../../dlg/properties/validation/index) of the Properties dialog box. If the document type is CSV, the document must be in CSV mode.

## How to Run

- Default Menu: None
- [All Commands](../tools/all_commands): **Edit** \> **Syntax Check**
- Toolbar: ![Syntax Check](../../images/csv_validate.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CSV_VALIDATE (3990)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3990);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3990
```
