# Use One-Based Numerical Characters for Column Header command

## Summary

Uses one-based numbering for the column header.

## Description

Uses one-based numerical characters for the column header. This command is equivalent to the status where both the **Use Alphabetical Characters for Column Header** and **Use Zero-Based Numerical Characters for Column Header** check boxes are cleared on the [**CSV Options** page](../../dlg/customize/csv_options/index) of the **Customize** dialog box. This command is available only when the column header is shown.

## How to Run

- Default Menu: **CSV** \> **Column Header Type** \> **1, 2, 3, ...**
- [All Commands](../tools/all_commands): **CSV** \> **Column Header Type** \> **1, 2, 3, ...**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Column Header Type** \> **1, 2, 3, ...**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HEADER_NUM (3986)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3986);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3986
```
