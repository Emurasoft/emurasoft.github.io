# EmEditor Professional 特有新功能

## 新增功能

- [功能強大豐富的巨集](macro)
- [多檔取代](replace_in_files)
- [指定一個編碼在檔案中尋找](grep)
- [合並視窗](tab_features)

## 新增命令

- [全部關閉不儲存](../cmd/file/quit_all)
- [制表位化命令](../cmd/convert/tabify)
- [非制表位化命令](../cmd/convert/untabify)
- [增加行縮排命令](../cmd/convert/indent)
- [減少行縮排命令](../cmd/convert/unindent)
- [注釋命令](../cmd/convert/edit_comment)
- [取消注釋命令](../cmd/convert/edit_uncomment)
- [插入變音符命令](../cmd/insert/insert_caron)
- [制表位化整個文件命令](../cmd/edit/space_to_tab)
- [移至上次的編輯位置命令](../cmd/edit/move_last_edit)
- [目前文件中的下一個書籤命令](../cmd/bookmarks/bookmark_next_within)
- [目前文件中的上一個書籤命令](../cmd/bookmarks/bookmark_prev_within)
- [多檔取代命令](../cmd/search/replace_in_files)
- [段落標記命令](../cmd/view/view_marks)
- [增大字型命令](../cmd/view/increase_font_size)
- [減小字型命令](../cmd/view/decrease_font_size)
- [使用臨時選項執行巨集命令](../cmd/macros/macro_run_options)
- [儲存巨集命令](../cmd/macros/macro_save)
- [編輯巨集命令](../cmd/macros/macro_edit)
- [選擇巨集命令](../cmd/macros/macro_select)
- [設為目前巨集命令](../cmd/macros/macro_select_this)
- [自訂巨集命令](../cmd/macros/customize_macro)
- [巨集參考命令](../cmd/macros/macro_help)
- [尋找巨集關鍵字命令](../cmd/macros/macro_help_word)
- [執行巨集命令](../cmd/macros/macro1)
- [啟用標籤頁命令](../cmd/window/window_combine)
- [尋找下一個 Unicode 字元命令](../cmd/search/find_next_unicode)
- [尋找上一個 Unicode 字元命令](../cmd/search/find_prev_unicode)
- [取消 Unicode 醒目提示命令](../cmd/search/erase_unicode_hilite)

## 增加新功能的已存在的命令

- [插入銳音符命令](../cmd/insert/insert_acute)
- [插入波形符命令](../cmd/insert/insert_tilde)

## 新的對話方塊

- [多檔取代對話方塊](../dlg/replace_in_files/index)
- [使用臨時選項執行巨集對話方塊](../dlg/macro_temp_options/index)
- [自訂巨集對話方塊](../dlg/macro_customize/index)

## 增加新選項的已存在的對話方塊

- [尋找對話方塊](../dlg/find/index)
- [取代對話方塊](../dlg/replace/index)
- [在檔案中尋找對話方塊](../dlg/find_in_files/index)
- [自訂對話方塊](../dlg/customize/index)
- [自訂系統匣圖示對話方塊](../dlg/tray/index)

## 工具列新增按鈕

- ![](../images/filesaveexit.webp)[儲存並關閉命令](../cmd/file/file_save_exit)
- ![](../images/saveexitall.webp)[儲存並全部關閉命令](../cmd/file/save_exit_all)
- ![](../images/nextparen.webp)[尋找配對的括號命令](../cmd/edit/next_paren)
- ![](../images/duplicateline.webp)[建立目前行的副本命令](../cmd/insert/duplicate_line)
- ![](../images/insertcontrol.webp)[插入特殊字元命令](../cmd/insert/insert_control)
- ![](../images/marks.webp)[段落標記命令](../cmd/view/view_marks)
- ![](../images/editcomment.webp)[注釋命令](../cmd/convert/edit_comment)
- ![](../images/edituncomment.webp)[取消注釋命令](../cmd/convert/edit_uncomment)
- ![](../images/indent.webp)[增加行縮排命令](../cmd/convert/indent)
- ![](../images/unindent.webp)[減少行縮排命令](../cmd/convert/unindent)
- ![](../images/macrosave.webp)[儲存巨集命令](../cmd/macros/macro_save)
- ![](../images/macroedit.webp)[編輯巨集命令](../cmd/macros/macro_edit)
- ![](../images/macroselect.webp)[選擇巨集命令](../cmd/macros/macro_select)
- ![](../images/windowsplithorzfix.webp)[切換水平分割命令](../cmd/window/window_split_horz_toggle)
- ![](../images/windowcombine.webp)[啟用標籤頁命令](../cmd/window/window_combine)
- ![](../images/increasefontsize.webp)[增大字型命令](../cmd/view/increase_font_size)
- ![](../images/decreasefontsize.webp)[減小字型命令](../cmd/view/decrease_font_size)
- ![](../images/replaceinfiles.webp)[多檔取代命令](../cmd/search/replace_in_files)
- ![](../images/bookmarkprevwithin.webp)[目前文件中的上一個書籤命令](../cmd/bookmarks/bookmark_prev_within)
- ![](../images/bookmarknextwithin.webp)[目前文件中的下一個書籤命令](../cmd/bookmarks/bookmark_next_within)

## 其他新增功能

- The [**尋找** 命令](../cmd/search/edit_find) 能搜尋發生換行的行如果在 [**搜尋** 選項卡](../dlg/customize/search/index) 上勾選了 **規則運算式 "." 匹配換行符** 核取方塊。可搜尋的換行的行數能在 **搜尋規則運算式的附加行** 文本框中被定義。
- 新增了 **「取代 >>」** 按鈕在 [**尋找** 對話方塊](../dlg/find/index) 中，讓您能立刻跳至 [**取代** 對話方塊](../dlg/replace/index)。
- 新增了 **「\> 」按鈕** 在所有搜尋對話方塊中來瀏覽可用的規則運算式。
- 新增了 **僅顯示檔案名** 核取方塊在 [**在檔案中尋找** 對話方塊](../dlg/find_in_files/index) 中。
- 新增了 **更改「尋找/取代」下拉清單中的字型** 核取方塊和 **只有當選定字型的字元集不是系統預設時才更改字型** 核取方塊在 [**自訂** 對話方塊](../dlg/customize/index) 中的 [**搜尋** 選項卡](../dlg/customize/search/index) 上，讓您能選擇條件當 **尋找/取代** 下拉清單中的字型被調整到目前字型時。
- 新增了一個快捷鍵來顯示 **系統匣圖示** 功能表。在預設情況下，它是 ALT + CTRL + N。您也可以在 [**自訂系統匣圖示** 對話方塊](../dlg/tray/index) 中的 **模擬滑鼠左鍵的快捷鍵** 文本框中自訂快捷方式。
- 新增了一個快捷鍵來啟動一個焦點在編輯框中的 EmEditor 視窗。原先的編輯框會充滿 EmEditor 內容當 EmEditor 視窗關閉時。這個快捷鍵的預設設定是 ALT + CTRL + X。您也可以在 [**自訂系統匣圖示** 對話方塊](../dlg/tray/index) 中的 **使用 EmEditor 抓取文本的快捷鍵** 文本框中自訂快捷方式。
- 當儲存一個檔案時，提示訊息 "該文件含有 Unicode 格式的字元 ... 是否繼續？" 會出現，按 **「取消」** 按鈕跳至不能被轉換為要儲存的編碼的字元，並且醒目提示 Unicode 字元。
- 新增了新的開關 /bk, /eh, /fu, /fn, /ko, /mf, /rc, /rd, /ri,  還有 /rw 到 [命令行選項](../howto/file/file_commandline) 中。
- 取代表達式包括小寫/大小以及半角/全角轉換。
- EmEditor Professional 為 Pentium 4 CPU 提供最佳化的版本(您仍然可以在別的處理器上執行EmEditor Professional )。
- 敬請期待更多功能被新增到 EmEditor Professional 中。
