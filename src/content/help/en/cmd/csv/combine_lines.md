# Combine Lines command

## Summary

Combines vertically adjacent duplicate cells in a CSV document.

## Description

This command displays the [**Combine Lines** dialog box](../../dlg/combine_lines/index), and combines vertical adjacent duplicate cells of the CSV document. This command is not available while lines are hidden, for example by a filter.

## How to Run

- Default Menu: **CSV** \> **Advanced** \> **Combine Lines**
- [All Commands](../tools/all_commands): **CSV** \> **Advanced** \> **Combine Lines**
- Toolbar: ![Columns/Separators toolbar button](../../images/columns_separators.webp) \+ **Combine Lines**
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_COMBINE_LINES (4060)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4060);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4060
```
