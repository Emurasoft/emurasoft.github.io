# Document 物件

此物件是一個開啟的文件。若要使用作用中的文件，請寫 `document`。若要使用其他文件，請參閱 [`Documents` 集合](../documents/index)。另請參閱[處理所有開啟的文件 (教學)](../tutorial/tutorial_documents)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`ActiveString`](active_string) | 檢索滑鼠指標所指位置的使用中字串。 |
| [`BookmarkCount`](bookmark_count) | 檢索文件中的書籤數。 |
| [`CellMode`](cell_mode) | 設定或檢索一個旗標來顯示選取模式是否是儲存格選取模式。 |
| [`Config`](config) | 檢索 [`Config` 物件](../config/index)。 |
| [`ConfigName`](document_configname) | 檢索或設定目前的組態名稱。 |
| [`Csv`](csv) | 檢索 [`Csv` 物件](../csv/index)。 |
| [`Encoding`](document_encoding) | 檢索或設定開啟的檔案的目前的編碼。 |
| [`FastView`](fast_view) | 檢索或設定文件是否處於快速檢視模式。 |
| [`filters`](filters) | 檢索或設定 [`Filters` 集合](../filters/index)。 |
| [`FontCategory`](document_fontcategory) | 檢索或設定目前的字型類別。 |
| [`FullName`](document_fullname) | 檢索文件的完整路徑以及檔案名稱。 |
| [`HeadingLines`](heading_lines) | 檢索或設定標題的行數 (不能捲動的區域)。 |
| [`HideQuotes`](hide_quotes) | 檢索或設定一個旗標，該旗標指示在 CSV 儲存格選取模式下是否啟用了「隱藏引號」顯示畫面。 |
| [`HighlightFind`](document_hightlightfind) | 決定是否要醒目提示搜尋字串。 |
| [`HighlightTag`](document_hightlighttag) | 決定是否要醒目提示標籤。 |
| [`MemorySize`](memory_size) | 檢索或設定文件的每個大記憶體區塊的最大大小，以 2 的冪次表示。 |
| [`Name`](document_name) | 檢索不帶路徑的文件的檔案名，或重新命名文件的檔案名。如果文件沒有標題，則重新命名文件標題而不儲存檔案。 |
| [`NarrowingBottom`](narrowing_bottom) | 檢索或設定僅編輯區域的底部 ( y 軸)。 |
| [`NarrowingTop`](narrowing_top) | 檢索或設定僅編輯區域的頂部 ( y 軸)。 |
| [`NewlineCode`](newline_code) | 檢索文件的目前的新行字元碼。 |
| [`Path`](document_path) | 檢索不帶檔案名稱的文件路徑。 |
| [`ReadOnly`](document_readonly) | 檢索或設定文件是否為唯讀。 |
| [`Saved`](document_saved) | 檢索或設定表示自從上次被儲存或開啟後文件是否已被修改的旗標。 |
| [`selection`](document_selection) | 檢索 [`Selection` 物件](../selection/index)。 |
| [`Text`](text) | 檢索文件文字。 |
| [`TextLength`](text_length) | 檢索文件文字的長度。 |
| [`Title`](title) | 檢索或設定文件標題。 |
| [`UnicodeSignature`](document_unicodesignature) | 檢索或設定旗標，表示 EmEditor 是否應新增 Unicode 簽章 (BOM) 當下次儲存該文件時。 |
| [`Untitled`](untitled) | 檢索標示文件是否未命名的旗標。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Activate`](document_activate) | 啟動文件。 |
| [`AutoFill`](autofill) | 對 CSV 文件執行自動填滿或快速填入操作。 |
| [`Close`](document_close) | 關閉文件。 |
| [`CombineColumns`](combinecolumns) | 在 CSV 模式下合併指定欄。 |
| [`CombineLines`](combine_lines) | 合併 CSV 文件中垂直相鄰的重複儲存格。 |
| [`ConvertCsv`](convert_csv) | 轉換 CSV 格式。 |
| [`CopyFullName`](document_copyfullname) | 複製文件的完整路徑以及檔案名稱到剪貼簿上。 |
| [`CopyPath`](document_copypath) | 僅複製文件的路徑到剪貼簿上。 |
| [`DeleteColumn`](delete_column) | 刪除 CSV 模式中指定的欄。 |
| [`DeleteDuplicates`](delete_duplicates) | 刪除重複行，或把重複行設為書籤。 |
| [`ExtractColumns`](extract_columns) | 抽出 CSV 文件中的指定欄並建立新文件。 |
| [`Filter`](filter) | 用指定的字串以及設定來篩選文件。 |
| [`GetCell`](getcell) | 在 CSV 模式中指定的儲存格中檢索文字。 |
| [`GetColumn`](getcolumn) | 在 CSV 模式中檢索文字欄。 |
| [`GetColumns`](getcolumns) | 在 CSV 模式中檢索欄數。 |
| [`GetLine`](getline) | 檢索指定行上的文字。 |
| [`GetLines`](getlines) | 檢索文件中的行數。 |
| [`InsertColumn`](insertcolumn) | 在 CSV 模式下插入文字欄。 |
| [`LogicalToSerial`](logicaltoserial) | 將指定位置的邏輯坐標轉換為從 1 開始的串行位置。 |
| [`LogicalToView`](logicaltoview) | 將指定位置的邏輯坐標轉換為顯示坐標，並檢索 [`Point` 物件](../point/index) 中的位置。 |
| [`MoveColumn`](movecolumn) | 在 CSV 模式下移動或複製指定欄。 |
| [`Numbering`](numbering) | 在游標位置或垂直選取處，插入編號。 |
| [`PivotTable`](pivot_table) | 在 CSV 文件中建立樞紐分析表。 |
| [`RearrangeColumns`](rearrange_columns) | 重排 CSV 欄。 |
| [`Redo`](document_redo) | 用 [**Undo** 命令](../../cmd/edit/edit_undo) 重做上次復原的動作。 |
| [`Save`](document_save) | 儲存文件。 |
| [`SerialToLogical`](serialtological) | 將串行位置轉換為邏輯坐標，並檢索在 [`Point` 物件](../point/index) 中的位置。 |
| [`SetCell`](setcell) | 在 CSV 模式下指定的儲存格中設定文字。 |
| [`SetColumn`](setcolumn) | 在 CSV 模式下設定文字欄。 |
| [`Sort`](sort) | 排序文件。 |
| [`SplitColumn`](split_column) | 用指定的分隔符號分割欄，並在 CSV 模式下將其放入右邊的欄或下方的行中。 |
| [`Undo`](document_undo) | 復原上一次的動作。 |
| [`Unpivot`](unpivot) | 透過壓平合併 CSV 資料將欄轉換為行。 |
| [`ValidateCsv`](validatecsv) | 驗證 CSV 文件並輸出錯誤，並可選擇調整分隔符位置。 |
| [`ViewToLogical`](viewtological) | 將指定位置的顯示坐標轉換為邏輯坐標，並檢索 [`Point` 物件](../point/index) 中的位置。 |
| [`write`](document_write) | 在目前的游標位置處插入或覆寫一個字串。 |
| [`writeln`](document_writeln) | 在目前的游標位置處插入或覆寫一個字串並換行。 |

## 版本

支援 EmEditor Professional 4.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
active_string
autofill
bookmark_count
cell_mode
combine_lines
combinecolumns
config
convert_csv
csv
delete_column
delete_duplicates
document_activate
document_close
document_configname
document_copyfullname
document_copypath
document_encoding
document_fontcategory
document_fullname
document_hightlightfind
document_hightlighttag
document_name
document_path
document_readonly
document_redo
document_save
document_saved
document_selection
document_undo
document_unicodesignature
document_write
document_writeln
extract_columns
fast_view
filter
filters
getcell
getcolumn
getcolumns
getline
getlines
heading_lines
hide_quotes
insertcolumn
logicaltoserial
logicaltoview
memory_size
movecolumn
narrowing_bottom
narrowing_top
newline_code
numbering
pivot_table
rearrange_columns
serialtological
setcell
setcolumn
sort
split_column
text
text_length
title
unpivot
untitled
validatecsv
viewtological
```
