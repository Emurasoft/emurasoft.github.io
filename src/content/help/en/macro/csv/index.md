# Csv Object

This object has the settings of a CSV format. To get the format of the current document, use `document.Csv`. To get another one, use the [`CsvList` collection](../csv_list/index). See also [Work with CSV (Tutorial)](../tutorial/tutorial_csv).

## Properties

| Property | Description |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | Corresponds to the **Allow delimiters in quotes** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`AllowNL`](allow_nl) | Corresponds to the **Allow newlines in quotes** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`Delimiter`](delimiter) | Retrieves or sets the delimiter for the current Csv object. |
| [`EnableTitle`](enable_title) | Corresponds to the **Toolbar button title** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`Escape`](escape) | Corresponds to the **Use an escape character** check box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`FirstDetectLine`](first_detect_line) | Corresponds to the **First line to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`Heading`](heading) | Corresponds to the **Column headings** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`LinesCell`](lines_cell) | Corresponds to the **Max newlines in a cell** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`MaxDetectLines`](max_detect_lines) | Corresponds to the **Max lines to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`MinDetectDelimiter`](min_detect_delimiter) | Corresponds to the **Min delimiters to detect** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`Name`](name) | Retrieves or sets the name for the current Csv object. |
| [`QuotationMark`](quotation_mark) | Retrieves or sets the quotation mark for the current Csv object. |
| [`RowHeading`](row_heading) | Corresponds to the **Row headings** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |
| [`Title`](title) | Corresponds to the **Toolbar button title** text box in the [**CSV** page](../../dlg/customize/csv/index) of the Customize dialog box. |

## Remarks

Changes made to the properties of a `Csv` object are saved only when its collection is assigned to the [`CsvList` property](../editor/csv_list) of the Editor object, for example `editor.CsvList = csvs;`.

## Examples

### \[JavaScript\]

The following example displays the settings of the CSV format of the current document.

```javascript
mycsv = document.Csv;
alert( mycsv.Name + "\r\n" + mycsv.Delimiter + "\r\n" + mycsv.Heading );
```

## Version

Supported on EmEditor Professional Version 15.2 or later.

```{toctree}
:hidden:
:maxdepth: 1
allow_delimiter
allow_nl
delimiter
enable_title
escape
first_detect_line
heading
lines_cell
max_detect_lines
min_detect_delimiter
name
quotation_mark
row_heading
title
```
