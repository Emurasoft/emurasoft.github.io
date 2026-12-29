# Csv Object

This object has the settings of a CSV format. To get the format of the current document, use `document.Csv`. To get another one, use the [`CsvList` collection](../csv_list/index). See also [Work with CSV (Tutorial)](../tutorial/tutorial_csv).

## Properties

| Property | Description |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | Specifies whether a cell in quotation marks can contain the delimiter. |
| [`AllowNL`](allow_nl) | Specifies whether a cell in quotation marks can contain newline characters. |
| [`Delimiter`](delimiter) | Retrieves or sets the delimiter for the current Csv object. |
| [`EnableTitle`](enable_title) | Specifies whether the toolbar button of the format shows the text of the [`Title`](title) property. |
| [`Escape`](escape) | Specifies whether a backslash before a delimiter makes it a normal character. |
| [`FirstDetectLine`](first_detect_line) | Specifies the first line that EmEditor checks when it checks whether a file has this format. |
| [`Heading`](heading) | Specifies how many lines at the top are column headings. |
| [`LinesCell`](lines_cell) | Specifies how many newline characters a cell can contain. It is used only if the [`AllowNL`](allow_nl) property is true. |
| [`MaxDetectLines`](max_detect_lines) | Specifies how many lines EmEditor checks when it checks whether a file has this format. |
| [`MinDetectDelimiter`](min_detect_delimiter) | Specifies how many delimiters each line must have at least, so that EmEditor detects the format. |
| [`Name`](name) | Retrieves or sets the name for the current Csv object. |
| [`QuotationMark`](quotation_mark) | Retrieves or sets the quotation mark for the current Csv object. |
| [`RowHeading`](row_heading) | Specifies how many columns at the left are row headings. |
| [`Title`](title) | Specifies the text of the toolbar button of the format. |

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
