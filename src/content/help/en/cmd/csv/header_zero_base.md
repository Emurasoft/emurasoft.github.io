# Use Zero-Based Numerical Characters for Column Header command

## Summary

Uses zero-based numbering for the column header.

## Description

Uses zero-based numerical characters for the column header. This command is equivalent to the status where the **Use Alphabetical Characters for Column Header** check box is cleared but the **Use Zero-Based Numerical Characters for Column Header** check box is set on the [**CSV Options** page](../../dlg/customize/csv_options/index) of the **Customize** dialog box. This command is available only when the column header is shown.

## How to Run

- Default Menu: **CSV** \> **Column Header Type** \> **0, 1, 2, ...**
- [All Commands](../tools/all_commands): **CSV** \> **Column Header Type** \> **0, 1, 2, ...**
- Toolbar: ![Heading pop-up](../../images/heading.webp) \+ **Column Header Type** \> **0, 1, 2, ...**
- Status Bar: None
- Default Shortcut Key: None

## Plug-in Command ID

```
EEID_HEADER_ZERO_BASE (3988)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3988);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3988
```
