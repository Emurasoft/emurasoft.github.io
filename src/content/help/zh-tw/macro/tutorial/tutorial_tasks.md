# 尋找合適的方法 (教學)

下表列出常見工作所使用的方法或屬性。

## 文字

| 目的 | 使用 |
| --- | --- |
| 讀取或取代選取的文字 | [`document.selection.Text`](../selection/selection_text) |
| 讀取全部文字 | [`document.Text`](../document/text) |
| 讀取一行 | [`document.GetLine`](../document/getline) |
| 計算行數 | [`document.GetLines`](../document/getlines) |
| 在游標處插入文字 | [`document.write`](../document/document_write) 或 [`document.writeln`](../document/document_writeln) |
| 讀取游標的位置 | [`GetActivePointX`](../selection/selection_getactivepointx) 和 [`GetActivePointY`](../selection/selection_getactivepointy) |
| 移動游標或選取文字 | [`SetActivePoint`](../selection/selection_setactivepoint) |
| 尋找或取代文字 | [`Find`](../selection/selection_find) 和 [`Replace`](../selection/selection_replace) |
| 一次尋找或取代多個單字 | [`BatchFind`](../selection/batch_find) 和 [`BatchReplace`](../selection/batch_replace) |
| 使用規則運算式測試字串 | [`editor.regex`](../editor/regex) |
| 排序行，或刪除重複行 | [`document.Sort`](../document/sort) 和 [`document.DeleteDuplicates`](../document/delete_duplicates) |
| 只顯示部分的行 | [`document.Filter`](../document/filter) 或 [`document.filters`](../document/filters) |
| 加上行號或其他編號 | [`document.Numbering`](../document/numbering) |

## CSV

| 目的 | 使用 |
| --- | --- |
| 取得欄數（不處於 CSV 模式時為 0） | [`document.GetColumns`](../document/getcolumns) |
| 讀取或變更儲存格 | [`GetCell`](../document/getcell) 和 [`SetCell`](../document/setcell) |
| 讀取或變更欄 | [`GetColumn`](../document/getcolumn) 和 [`SetColumn`](../document/setcolumn) |
| 新增、移動或刪除欄 | [`InsertColumn`](../document/insertcolumn)、[`MoveColumn`](../document/movecolumn) 和 [`DeleteColumn`](../document/delete_column) |
| 合併兩個 CSV 文件 | [`editor.Join`](../editor/join) |
| 建立樞紐分析表 | [`document.PivotTable`](../document/pivot_table) |

## 文件和檔案

| 目的 | 使用 |
| --- | --- |
| 開啟檔案或建立新文件 | [`editor.OpenFile`](../editor/editor_openfile) 和 [`editor.NewFile`](../editor/editor_newfile) |
| 儲存文件 | [`document.Save`](../document/document_save) |
| 讀取文件的名稱或路徑 | [`document.Name`](../document/document_name) 和 [`document.FullName`](../document/document_fullname) |
| 處理所有開啟的文件 | [`editor.Documents`](../editor/editor_documents) |
| 比較兩個文件 | [`editor.Compare`](../editor/compare) |
| 在多個檔案中尋找或取代文字 | [`editor.FindInFiles`](../editor/editor_findinfiles) 和 [`editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| 讓使用者選擇檔案 | [`editor.FileDialog`](../editor/filedialog) |

## 其他

| 目的 | 使用 |
| --- | --- |
| 顯示訊息或問題 | [`alert`](../window/window_alert)、[`confirm`](../window/window_confirm) 和 [`prompt`](../window/window_prompt) |
| 在狀態列上顯示結果 | [`status`](../window/window_status) |
| 顯示功能表 | [`CreatePopupMenu`](../window/createpopupmenu) |
| 執行 EmEditor 的任何命令 | [`editor.ExecuteCommandByID`](../editor/editor_executecommandbyid) |
| 執行其他程式 | [`shell.Run`](../shell/run) |
| 讀取或變更設定 | [`document.Config`](../document/config) |

## 如果找不到方法

請在手動進行工作的同時[錄製巨集](tutorial_record)，然後查看巨集的內容。如果該工作是命令，[命令參考](../../cmd/index)中該命令的頁面會列出其 ID。請參閱[執行 EmEditor 的命令 (教學)](tutorial_command)。
