# Csv 对象

此对象包含一个 CSV 格式的设置。要获取当前文档的格式，请使用 `document.Csv`。要获取其他格式，请使用 [`CsvList` 集合](../csv_list/index)。另请参阅[处理 CSV (教程)](../tutorial/tutorial_csv)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **允许分隔符在引号内** 复选框对应。 |
| [`AllowNL`](allow_nl) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **允许换行符在引号内** 复选框对应。 |
| [`Delimiter`](delimiter) | 检索或设置当前 Csv 对象的分隔符。 |
| [`EnableTitle`](enable_title) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **工具栏按钮标题** 复选框对应。 |
| [`Escape`](escape) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **使用转义字符** 复选框对应。 |
| [`FirstDetectLine`](first_detect_line) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的首行** 文本框对应。 |
| [`Heading`](heading) | 与在自定义对话框中 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上的 **列标题** 文本框对应。 |
| [`LinesCell`](lines_cell) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **一个单元格中的最大换行数** 文本框对应。 |
| [`MaxDetectLines`](max_detect_lines) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的最大行数** 文本框对应。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **要检测的最少分隔符数** 文本框对应。 |
| [`Name`](name) | 检索或设置当前 Csv 对象的名称。 |
| [`QuotationMark`](quotation_mark) | 检索或设置当前 Csv 对象的引号标记。 |
| [`RowHeading`](row_heading) | 与在自定义对话框中 [**CSV 格式** 页面](../../dlg/customize/csv/index) 上的 **行标题** 文本框对应。 |
| [`Title`](title) | 与在自定义对话框中 [**CSV** 页面](../../dlg/customize/csv/index) 上的 **工具栏按钮标题** 文本框对应。 |

## 备注

只有将集合分配给 Editor 对象的 [`CsvList` 属性](../editor/csv_list) 时（例如 `editor.CsvList = csvs;`），对 `Csv` 对象属性所做的更改才会被保存。

## 示例

### \[JavaScript\]

下面的示例显示当前文档的 CSV 格式的设置。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + "\r\n" + mycsv.Delimiter + "\r\n" + mycsv.Heading );
```

## 版本

支持 EmEditor 15.2 或之后的版本。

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
