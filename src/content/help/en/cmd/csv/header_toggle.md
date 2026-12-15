# Column Header command

## Summary

Shows or hides the column header.

## Description

Shows or hides the column header in all CSV documents. This command selects or clears the **Show column header** check box on the [**CSV Options** page](../../dlg/customize/csv_options/index) of the **Customize** dialog box. While this check box is selected, EmEditor displays the column header when one of the CSV formats is selected. This command is available only in a CSV, TSV, or DSV mode.

## How to Run

- Default Menu: **CSV** \> **Column Header**
- [All Commands](../tools/all_commands): **CSV** \> **Column Header**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Column Header**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HEADER_TOGGLE (3985)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3985);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3985
```
