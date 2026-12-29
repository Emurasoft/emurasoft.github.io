# Csv 物件

此物件包含 CSV 格式的設定。若要取得目前文件的格式，請使用 `document.Csv`。若要取得其他格式，請使用 [`CsvList` 集合](../csv_list/index)。另請參閱[處理 CSV (教學)](../tutorial/tutorial_csv)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 指定是否允許引號內的儲存格包含分隔符號。 |
| [`AllowNL`](allow_nl) | 指定是否允許引號內的儲存格包含換行字元。 |
| [`Delimiter`](delimiter) | 檢索或設定目前的 Csv 物件的分隔符號。 |
| [`EnableTitle`](enable_title) | 指定是否在此格式的工具列按鈕上顯示 [`Title`](title) 屬性的文字。 |
| [`Escape`](escape) | 指定是否將前面有反斜線的分隔符號視為一般字元。 |
| [`FirstDetectLine`](first_detect_line) | 指定 EmEditor 判斷檔案是否為此格式時，要檢查的第一行。 |
| [`Heading`](heading) | 指定頂端有幾行是欄標題。 |
| [`LinesCell`](lines_cell) | 指定一個儲存格最多可以包含幾個換行字元。僅當 [`AllowNL`](allow_nl) 屬性為 true 時才會使用。 |
| [`MaxDetectLines`](max_detect_lines) | 指定 EmEditor 判斷檔案是否為此格式時，要檢查的行數。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | 指定每一行至少要有幾個分隔符號，EmEditor 才會偵測到此格式。 |
| [`Name`](name) | 檢索或設定目前的 Csv 物件的名稱。 |
| [`QuotationMark`](quotation_mark) | 檢索或設定目前的 Csv 物件的引號標記。 |
| [`RowHeading`](row_heading) | 指定左側有幾欄是列標題。 |
| [`Title`](title) | 指定此格式的工具列按鈕上的文字。 |

## 備註

只有將 `Csv` 物件所屬的集合分配給 Editor 物件的 [`CsvList` 屬性](../editor/csv_list) 時 (例如 `editor.CsvList = csvs;`)，對其屬性所做的變更才會被儲存。

## 範例

### \[JavaScript\]

以下範例會顯示目前文件的 CSV 格式的設定。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + "\r\n" + mycsv.Delimiter + "\r\n" + mycsv.Heading );
```

## 版本

支援 EmEditor 15.2 或之後的版本。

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
