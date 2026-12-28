# Csv 物件

此物件包含 CSV 格式的設定。若要取得目前文件的格式，請使用 `document.Csv`。若要取得其他格式，請使用 [`CsvList` 集合](../csv_list/index)。另請參閱[處理 CSV (教學)](../tutorial/tutorial_csv)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`AllowDelimiter`](allow_delimiter) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **允許分隔符號在引號內** 核取方塊對應。 |
| [`AllowNL`](allow_nl) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **允許換行字元在引號內** 核取方塊對應。 |
| [`Delimiter`](delimiter) | 檢索或設定目前的 Csv 物件的分隔符號。 |
| [`EnableTitle`](enable_title) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **工具列按鈕標題** 核取方塊對應。 |
| [`Escape`](escape) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **使用逸出字元** 核取方塊對應。 |
| [`FirstDetectLine`](first_detect_line) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **要偵測的第一行** 文字方塊對應。 |
| [`Heading`](heading) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **欄標題** 文字方塊對應。 |
| [`LinesCell`](lines_cell) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **一個儲存格中的最大換行數** 文字方塊對應。 |
| [`MaxDetectLines`](max_detect_lines) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **要偵測的最大行數** 文字方塊對應。 |
| [`MinDetectDelimiter`](min_detect_delimiter) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **要偵測的最少分隔符號數** 文字方塊對應。 |
| [`Name`](name) | 檢索或設定目前的 Csv 物件的名稱。 |
| [`QuotationMark`](quotation_mark) | 檢索或設定目前的 Csv 物件的引號標記。 |
| [`RowHeading`](row_heading) | 與在自訂對話方塊中 [**CSV 格式** 頁面](../../dlg/customize/csv/index) 上的 **列標題** 文字方塊對應。 |
| [`Title`](title) | 與在自訂對話方塊中 [**CSV** 頁面](../../dlg/customize/csv/index) 上的 **工具列按鈕標題** 文字方塊對應。 |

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
