# Csv 对象

此对象包含一个 CSV 格式的设置。要获取当前文档的格式，请使用 `document.Csv`。要获取其他格式，请使用 [`CsvList` 集合](../csv_list/index)。另请参阅[处理 CSV (教程)](../tutorial/tutorial_csv)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 指定是否允许引号内的单元格包含分隔符。 |
| [`AllowNL`](allow_nl) | 指定是否允许引号内的单元格包含换行符。 |
| [`Delimiter`](delimiter) | 检索或设置当前 Csv 对象的分隔符。 |
| [`EnableTitle`](enable_title) | 指定是否在该格式的工具栏按钮上显示 [`Title`](title) 属性的文本。 |
| [`Escape`](escape) | 指定是否将前面带有反斜杠的分隔符视为普通字符。 |
| [`FirstDetectLine`](first_detect_line) | 指定 EmEditor 检查文件是否为此格式时，从哪一行开始检查。 |
| [`Heading`](heading) | 指定顶部有多少行是列标题。 |
| [`LinesCell`](lines_cell) | 指定一个单元格最多可以包含多少个换行符。仅当 [`AllowNL`](allow_nl) 属性为 true 时使用。 |
| [`MaxDetectLines`](max_detect_lines) | 指定 EmEditor 检查文件是否为此格式时，检查多少行。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | 指定每行至少需要包含多少个分隔符，EmEditor 才会检测为此格式。 |
| [`Name`](name) | 检索或设置当前 Csv 对象的名称。 |
| [`QuotationMark`](quotation_mark) | 检索或设置当前 Csv 对象的引号标记。 |
| [`RowHeading`](row_heading) | 指定左侧有多少列是行标题。 |
| [`Title`](title) | 指定该格式的工具栏按钮的文本。 |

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
