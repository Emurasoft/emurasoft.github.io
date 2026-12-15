# Use Alphabetical Characters for Column Header command

## Summary

Uses alphabetical characters for the column header.

## Description

Uses alphabetical characters for the column header. This command is equivalent to the status where the **Use Alphabetical Characters for Column Header** check box is set on the [**CSV Options** page](../../dlg/customize/csv_options/index) of the **Customize** dialog box. This command is available only when the column header is shown.

## How to Run

- Default Menu: **CSV** \> **Column Header Type** \> **A, B, C, ...**
- [All Commands](../tools/all_commands): **CSV** \> **Column Header Type** \> **A, B, C, ...**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Column Header Type** \> **A, B, C, ...**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HEADER_ALPHA (3987)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3987);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3987
```
