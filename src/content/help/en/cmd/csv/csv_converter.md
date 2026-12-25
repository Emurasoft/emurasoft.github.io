# CSV Converter command

## Summary

Shows or hides the CSV Converter.

## Description

Shows or hides the CSV Converter. This command is not available in a read-only document, except in Fast View.

The CSV Converter changes the separators of the current CSV document. Unlike **Replace**, it does not change the separators inside quoted cells.

### Convert to list box

Select the new format, and click **Convert Now**. The list contains the formats defined on the [**CSV Formats** page](../../dlg/customize/csv/index). To align the columns with spaces, select **Fixed-Width Columns**.

### Column widths text box

Specifies the widths of the columns, separated by commas, when you convert to or from fixed-width columns. For example, `7,8` splits the first 7 characters and the next 8 characters of each line into separate cells, and the rest into a third cell.

### Auto Add button

Finds the columns of a document with fixed-width columns, and enters their widths. This button is available only in the Normal Mode.

### Assume all half-width characters checkbox

Assumes that all characters are half-width, which makes the conversion faster. Do not check this if the document contains full-width characters, such as Japanese or Chinese text.

### Discard undo information checkbox

Makes the conversion of a large document faster and uses less memory, but you cannot undo the conversion.

### Truncate strings if longer than the column width checkbox

When you convert to fixed-width columns, cuts the text that is longer than the width of the column. The text that does not fit is lost.

### Warn if an invalid format is detected checkbox

Displays a warning if the CSV format of the document is not valid.

### Apply to all documents in the group checkbox

Converts all documents in the group.

### Other operations

These buttons do not change the separators. They run the [**Remove Unnecessary Quotes**](remove_unnecessary_quotes), [**Remove Embedded Newlines**](remove_embedded_nl), and [**Quote All Cells**](add_quotes) commands.

## How to Run

- Default Menu: **CSV** \> **CSV Converter**
- [All Commands](../tools/all_commands): **CSV** \> **CSV Converter**
- Toolbar: ![CSV Converter](../../images/convert_to.webp)
- Status Bar: None
- Default Keyboard Shortcut: None

## Plug-in Command ID

```
EEID_CSV_CONVERTER (3891)
```

## Macros

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(3891);
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 3891
```
