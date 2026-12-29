# 尋找合適的函式

本頁依用途列出外掛程式參考中的函式。 {{win}}

## 文字

| 用途 | 函式 |
| --- | --- |
| 在游標處插入文字 | [`Editor_InsertW`](../macro/editor_insertw), [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| 讀取選取的文字 | [`Editor_GetSelTextW`](../macro/editor_getseltextw) |
| 讀取全部文字 | [`Editor_GetTextW`](../macro/editor_gettextw) |
| 讀取一行 | [`Editor_GetLineW`](../macro/editor_getlinew) |
| 讀取游標處的單字 | [`Editor_GetWord`](../macro/editor_getword) |
| 計算行數 | [`Editor_GetLines`](../macro/editor_getlines) |
| 變更大小寫或轉換字元 | [`Editor_Convert`](../macro/editor_convert) |
| 插入編號 | [`Editor_Numbering`](../macro/editor_numbering) |
| 排序行 | [`Editor_Sort`](../macro/editor_sort) |
| 刪除重複行或將其加入書籤 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 讀取或新增剪貼簿歷史記錄中的文字 | [`Editor_GetClip`](../macro/editor_getclip), [`Editor_InsertClip`](../macro/editor_insertclip) |

## 游標和選取範圍

| 用途 | 函式 |
| --- | --- |
| 讀取或移動游標 | [`Editor_GetCaretPos`](../macro/editor_getcaretpos), [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| 讀取選取範圍的開始和結束位置 | [`Editor_GetSelStart`](../macro/editor_getselstart), [`Editor_GetSelEnd`](../macro/editor_getselend) |
| 選取部分文字 | [`Editor_SetSelView`](../macro/editor_setselview), [`Editor_SetSelLength`](../macro/editor_setsellength) |
| 讀取多重選取 | [`Editor_GetMultiSel`](../macro/editor_getmultisel) |
| 捲動 | [`Editor_SetScrollPosEx`](../macro/editor_setscrollposex) |
| 轉換位置 | [`Editor_LogicalToView`](../macro/editor_logicaltoview), [`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) |

## 搜尋

| 用途 | 函式 |
| --- | --- |
| 尋找下一個符合的字串 | [`Editor_FindW`](../macro/editor_findw) |
| 取代或計算符合的字串 | [`Editor_FindReplace`](../macro/editor_findreplace) |
| 一次取代多個字串 | [`Editor_BatchFindReplace`](../macro/editor_batchfindreplace) |
| 在檔案中搜尋或取代 | [`Editor_FindInFiles`](../macro/editor_findinfiles), [`Editor_ReplaceInFiles`](../macro/editor_replaceinfiles) |
| 使用規則運算式檢查字串 | [`Editor_MatchRegex`](../macro/editor_matchregex), [`Editor_FindRegex`](../macro/editor_findregex) |
| 只顯示部分行 | [`Editor_Filter`](../macro/editor_filter) |

## CSV

| 用途 | 函式 |
| --- | --- |
| 讀取或寫入儲存格 | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| 讀取或寫入欄 | [`Editor_GetColumn`](../macro/editor_getcolumn), [`Editor_SetColumn`](../macro/editor_setcolumn) |
| 移動、刪除或合併欄 | [`Editor_EditColumn`](../macro/editor_editcolumn), [`Editor_RearrangeColumns`](../macro/editor_rearrangecolumns) |
| 分割欄 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 合併兩個文件 | [`Editor_Join`](../macro/editor_join) |
| 建立樞紐分析表 | [`Editor_PivotTable`](../macro/editor_pivottable), [`Editor_Unpivot`](../macro/editor_unpivot) |
| 變更 CSV 格式 | [`Editor_ConvertCsv`](../macro/editor_convertcsv) |

## 文件和設定

| 用途 | 函式 |
| --- | --- |
| 開啟或儲存檔案 | [`Editor_LoadFileW`](../macro/editor_loadfilew), [`Editor_SaveFileW`](../macro/editor_savefilew) |
| 讀取路徑、編碼和其他資訊 | [`Editor_Info`](../macro/editor_info), [`Editor_DocInfoEx`](../macro/editor_docinfoex) |
| 比較兩個文件 | [`Editor_Compare`](../macro/editor_compare) |
| 讀取或變更組態 | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| 讀取或變更組態的屬性 | [`CCustomizeInfo`](../structure/customize_info) |
| 儲存外掛程式的設定 | [`Editor_RegSetValue`](../macro/editor_regsetvalue) 或[框架](../framework/index) |
| 編輯不是檔案的文字 | [`Editor_EditTemp`](../macro/editor_edittemp) |

## 視窗和訊息

| 用途 | 函式 |
| --- | --- |
| 在狀態列上顯示文字 | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| 寫入輸出列 | [`Editor_OutputString`](../macro/editor_outputstring) |
| 執行程式並顯示其輸出 | [`Editor_OutputProcess`](../macro/editor_outputprocess) |
| 顯示工具提示 | [`Editor_ShowTip`](../macro/editor_showtip) |
| 開啟自訂列 | [`Editor_CustomBarOpen`](../macro/editor_custombaropen) |
| 開啟工具列 | [`Editor_ToolbarOpen`](../macro/editor_toolbaropen) |
| 執行命令、巨集或其他外掛程式 | [`Editor_ExecCommand`](../macro/editor_execcommand), [`Editor_RunMacro`](../macro/editor_runmacro), [`Editor_ExecPlugin`](../macro/editor_execplugin) |

## 另請參閱

- [內嵌函式](../macro/index)
- [訊息](../message/index)
- [從巨集到外掛程式 (教學)](from_macro)
- [處理選取範圍 (教學)](selections)
- [排序和篩選表格 (教學)](table)
