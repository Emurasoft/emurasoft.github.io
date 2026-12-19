# EmEditor for Mac 的鍵盤快速鍵

EmEditor for Mac 有兩組預設鍵盤快速鍵：

- **Mac 預設** 遵循 macOS 的慣例。使用 Ctrl 的 Windows 快速鍵通常會變成同一個按鍵加上 ⌘ (Command)；如果 macOS 對某個命令有自己的按鍵，則使用該按鍵：⇧⌘Z 為 **重做**，⌘G 為 **尋找下一個**，⌥⌘F 為 **取代**，⌘L 為 **跳躍**。游標鍵的運作方式與其他 Mac App 相同。除非您選擇另一組，否則會使用這一組。
- **Windows 樣式** 在 Mac 允許的範圍內盡可能保留 EmEditor for Windows 的快速鍵：Ctrl 變為 ⌘，Alt 變為 ⌥ (Option)，Shift 仍為 ⇧。功能鍵、Home、End、Page Up 和 Page Down 的運作方式與 Windows 上相同。

本說明的命令頁面將 Windows 快速鍵顯示為 **預設捷徑**，將 **Mac 預設** 組的快速鍵顯示為 **預設捷徑 (Mac)**。下面的[表格](#all-default-shortcuts)列出了這兩組快速鍵。

## 符號

符號 | 按鍵
--|--
⌘ | Command
⌥ | Option
⇧ | Shift
⌃ | Control
⌫ | Delete（退格）
⌦ | 向前刪除（在沒有此按鍵的鍵盤上為 Fn+Delete）
↩ | Return
⇥ | Tab
← → ↑ ↓ | 方向鍵

## 選擇一組快速鍵

- 在啟動視窗中，在 **快速鍵** 清單中選取 **Mac 預設** 或 **Windows 樣式**。這會將所有組態的快速鍵重設為該組。如果您會因此失去自己變更過的快速鍵，EmEditor 會先詢問。
- 若只要變更一個組態，請開啟組態屬性的 [**鍵盤** 頁面](../../dlg/properties/keyboard/index)，按一下 **重設**，然後選取 **Mac 預設** 或 **Windows 樣式**。

當某個組態的快速鍵與該組不同時，啟動視窗會在該組名稱之後顯示 **(已修改)**。

與在 Windows 上一樣，您可以在組態屬性的 **鍵盤** 頁面上變更任何命令的快速鍵。**說明** 功能表上的 **鍵盤配置** 會列出目前有效的快速鍵。

## 注意事項

- **macOS 保留的快速鍵。** 兩組都不使用 ⌘Tab、⌘\`、⌘Space、⌃Space、⇧⌘Q、⌃⌘Q、⌥⌘D、⌃⌘D、螢幕截圖按鍵（⇧⌘3、⇧⌘4、⇧⌘5），也不使用 ⌃ 加方向鍵（Mission Control）。⌘Q 一律會結束 EmEditor。
- **Windows 樣式從 macOS 取用的快速鍵。** 使用 **Windows 樣式** 時，⌘H 是 **取代** 而不是 **隱藏 EmEditor**，⌘M 是 **下一個拼字錯誤** 而不是 **縮小**，⌘. 是 **搜尋符合的標籤**。EmEditor 會在套用該組之前列出這些快速鍵。
- **Option 加字母會輸入字元。** 在 Mac 上，⌥ 加字母、數字或標點符號鍵會輸入字元（⌥2 會輸入 ™）。因此，使用 Alt 加這類按鍵的 Windows 快速鍵在兩組中都使用 ⌥⌘：Alt+N（**編號**）為 ⌥⌘N。
- **功能鍵。** 在 Mac 筆記型電腦上，除非您按住 Fn 或在「系統設定」中變更此行為，否則 F1 到 F12 會控制亮度、音量和媒體。常用的命令在 **Mac 預設** 組中也有使用 ⌘ 的快速鍵。F11 在 macOS 中預設為 **顯示桌面**，因此用於 **版面配置 1** 的 F11 只有在您於「系統設定」中釋出該按鍵後才能運作。
- **帶重音符號的字元。** **Mac 預設** 組沒有用於插入重音符號和特殊字元之命令的快速鍵，因為 macOS 使用 ⌥（⌥E，然後按字母，可輸入尖音符號）或按住字母鍵來輸入這些字元。
- **Emacs 樣式的按鍵。** ⌃A、⌃E、⌃F、⌃B、⌃N、⌃P、⌃D、⌃H 以及 macOS 文字系統的其他按鍵可在編輯器中使用。
- **其他語言的鍵盤。** macOS 會將使用標點符號鍵的快速鍵（例如 ⌘] 和 ⌘;）移到您的鍵盤配置所具有的按鍵上。

## 所有預設快速鍵 {#all-default-shortcuts}

**Mac 預設** 和 **Windows 樣式** 是 EmEditor for Mac 的兩組快速鍵。最後一欄顯示 EmEditor for Windows 的快速鍵以供比較。一個命令有多個快速鍵時，以逗號分隔。

### 檔案

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[新文字檔](../../cmd/file/file_new) | ⌘N | ⌘N | CTRL+N
[開啟](../../cmd/file/file_open) | ⌘O | ⌘O | CTRL+O
[儲存](../../cmd/file/file_save) | ⌘S | ⌘S | CTRL+S
[儲存並關閉](../../cmd/file/file_save_exit) | ⌃⌘W | ⌘E | CTRL+E
[儲存並全部關閉](../../cmd/file/save_exit_all) | ⌃⌥⌘W | ⇧⌘E | CTRL+SHIFT+E
[關閉](../../cmd/file/app_exit) | ⌘W | ⌘W, ⌘F4 | CTRL+F4 或 CTRL+W
[全部關閉](../../cmd/file/exit_all) | ⌥⌘W | ⌥⌘W | ALT+SHIFT+X
[最後關閉的檔案](../../cmd/file/most_recent_closed_file) | ⇧⌘T | ⇧⌘T | CTRL+SHIFT+T
[列印](../../cmd/file/file_print) | ⌘P | ⌘P | CTRL+P
[儲存預設工作區](../../cmd/file/save_workspace) | ⌃⌘S | ⇧⌘0 | CTRL+SHIFT+0
[還原預設工作區](../../cmd/file/load_workspace) | ⌥⌘0 | ⌥⌘0 | ALT+0

### 編輯

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[復原](../../cmd/edit/edit_undo) | ⌘Z | ⌘Z | CTRL+Z 或 ALT+BACKSPACE
[重做](../../cmd/edit/edit_redo) | ⇧⌘Z | ⌘Y | CTRL+Y
[剪下](../../cmd/edit/edit_cut) | ⌘X | ⌘X, ⇧⌦ | CTRL+X 或 SHIFT+DELETE
[複製](../../cmd/edit/edit_copy) | ⌘C | ⌘C, ⌘Insert | CTRL+C 或 CTRL+INSERT
[貼上](../../cmd/edit/edit_paste) | ⌘V | ⌘V, ⇧Insert | CTRL+V 或 Shift+Insert
[顯示剪貼簿記錄](../../cmd/edit/clipboard_history) | ⇧⌘V | ⇧⌘V, ⇧⌘Insert | CTRL+SHIFT+V, CTRL+SHIFT+INSERT
[貼為系統預設編碼](../../cmd/edit/edit_paste_ansi) | 無 | 無 | ALT+CTRL+V
[貼上包含換行字元](../../cmd/edit/paste_return) | ⌘J | ⌘J | CTRL+J
[複製為引用文字並取消選取](../../cmd/edit/edit_copy_prefix_deselect) | ⌥⌘C | ⌥⌘C | CTRL+SHIFT+Q
[剪下行](../../cmd/edit/edit_cut_line) | ⌥⌘X | ⌘L | CTRL+L
[刪除行](../../cmd/edit/delete_line) | ⇧⌘L | ⇧⌘L | CTRL+SHIFT+L
[重複行](../../cmd/insert/duplicate_line) | ⌥⇧⌘↓ | ⇧⌘Y | CTRL+SHIFT+Y
[將此行上移](../../cmd/edit/move_line_up) | ⌥⌘[ | ⇧⌘↑ | CTRL + SHIFT + UP
[將此行下移](../../cmd/edit/move_line_down) | ⌥⌘] | ⇧⌘↓ | CTRL + SHIFT + DOWN
[在上方插入一行](../../cmd/insert/line_open_above) | ⇧↩ | ⇧↩ | SHIFT+ENTER
[在下方插入一行](../../cmd/insert/line_open_below) | ⇧⌘↩ | ⇧⌘↩ | CTRL+SHIFT+ENTER
[全部選取](../../cmd/edit/edit_select_all) | ⌘A | ⌘A | CTRL+A
[選取所有符合的結果](../../cmd/search/select_all_occurrences) | ⇧⌘A | ⇧⌘A | CTRL+Shift+A
[加入下一個符合結果](../../cmd/search/add_next_occurrence) | ⌘R | ⌘R | CTRL+R
[跳躍](../../cmd/edit/jump) | ⌘L | ⌘G | CTRL+G
[後退](../../cmd/edit/caret_back) | ⌃- | ⌥← | ALT + LEFT
[前進](../../cmd/edit/caret_forward) | ⌃⇧- | ⌥→ | ALT + RIGHT
[移至上次的編輯位置](../../cmd/edit/move_last_edit) | ⌥⌘Z | ⇧⌘Z | CTRL + SHIFT + Z
[還原視窗位置](../../cmd/window/restore_pos) | ⌘9 | ⌘9 | CTRL + 9
[尋找符合的括弧](../../cmd/edit/next_paren) | ⌃] | ⌘] | CTRL+\]
[延伸選取到符合的括弧](../../cmd/edit/shift_next_paren) | ⌃⇧] | ⇧⌘] | CTRL+SHIFT+\]
[尋找對應的標籤](../../cmd/edit/next_tag) | ⌃. | ⌘. | CTRL+.
[延伸選取到對應的標籤](../../cmd/edit/shift_next_tag) | ⌃⇧. | ⇧⌘. | CTRL+SHIFT+.
[重複上一個命令](../../cmd/edit/repeat_last_command) | ⇧⌘R | ⇧⌘G | CTRL+Shift+G
[插入/覆寫](../../cmd/insert/insert) | Insert | Insert | Insert
[目前組態的屬性](../../cmd/tools/customize) | ⌥⌘, | ⌥↩, ⌥⌘, | ALT+ENTER

### 插入

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[日期和時間](../../cmd/insert/insert_date_time) | ⇧F5 | ⇧F5 | SHIFT+F5
[插入特殊字元](../../cmd/insert/insert_control) | ⇧⌘I | ⇧⌘I | CTRL + SHIFT + I
[插入表情符號](../../cmd/insert/insert_emoji) | ⌃⌘Space | ⌃⌘Space | 無
[編號](../../cmd/insert/numbering) | ⌥⌘N | ⌥⌘N | ALT+N
[插入尖音符號](../../cmd/insert/insert_acute) | 無 | ⌘' | CTRL+'
[插入抑音符號](../../cmd/insert/insert_grave) | 無 | 無 | CTRL+\`
[插入揚抑符號](../../cmd/insert/insert_circumflex) | 無 | ⇧⌘6 | CTRL+SHIFT+6
[插入波狀符號](../../cmd/insert/insert_tilde) | 無 | 無 | CTRL+SHIFT+\`
[插入分音符號](../../cmd/insert/insert_diaeresis) | 無 | ⇧⌘; | CTRL + SHIFT + ;
[插入下加符號](../../cmd/insert/insert_cedilla) | 無 | 無 | CTRL + ,
[插入圓環重音符號](../../cmd/insert/insert_ring_above) | 無 | ⇧⌘2 | CTRL+SHIFT+2
[插入連字符號](../../cmd/insert/insert_ligature) | 無 | ⇧⌘7 | CTRL+SHIFT+7
[插入畫線符號](../../cmd/insert/insert_stroke) | 無 | ⌘/ | CTRL+/
[插入抑揚符號](../../cmd/insert/insert_caron) | 無 | ⌥⇧⌘6 | ALT+SHIFT+6
[插入長音符號](../../cmd/insert/insert_macron) | 無 | 無 | ALT + -
[插入版權符號](../../cmd/insert/insert_copyright) | 無 | 無 | ALT+CTRL+C
[插入註冊符號](../../cmd/insert/insert_registered) | 無 | ⌥⌘R | ALT+CTRL+R
[插入商標符號](../../cmd/insert/insert_trademark) | 無 | ⌥⌘T | ALT+CTRL+T
[插入歐元符號](../../cmd/insert/insert_euro) | 無 | ⌥⌘E | ALT+CTRL+E
[插入倒轉的驚嘆號](../../cmd/insert/insert_inverted_exclamation) | 無 | ⌥⇧⌘1 | ALT+CTRL+SHIFT+1
[插入倒轉的問號](../../cmd/insert/insert_inverted_question) | 無 | ⌥⇧⌘/ | ALT+CTRL+SHIFT+/

### 轉換

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[小寫](../../cmd/convert/make_lower) | ⌘U | ⌘U | CTRL+U
[大寫](../../cmd/convert/make_upper) | ⇧⌘U | ⇧⌘U | CTRL+SHIFT+U
[半形/全形轉換](../../cmd/edit/convert) | ⌘T | ⌘T | CTRL+T
[粗體](../../cmd/edit/markdown_bold) | ⌘B | ⌘B | CTRL+B
[字元碼值](../../cmd/view/watch_char_code) | ⌘I | ⌘I | CTRL+I
[增加行縮排](../../cmd/convert/indent) | ⌘] | 無 | 無
[減少行縮排](../../cmd/convert/unindent) | ⌘[ | ⇧⇥ | SHIFT + TAB

### 書籤

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[切換書籤](../../cmd/bookmarks/bookmark_toggle) | ⌘F2 | ⌘F2 | CTRL+F2 或 Ctrl+K, K
[此群組中的下一個書籤](../../cmd/bookmarks/bookmark_next) | F2 | F2 | F2
[此群組中的上一個書籤](../../cmd/bookmarks/bookmark_prev) | ⇧F2 | ⇧F2 | SHIFT+F2
[清除目前文件中的所有書籤](../../cmd/bookmarks/bookmark_clear) | ⇧⌘F2 | ⇧⌘F2 | CTRL+SHIFT+F2 或 Ctrl+K, L

### 搜尋

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[尋找](../../cmd/search/edit_find) | ⌘F | ⌘F | CTRL+F
[尋找下一個](../../cmd/search/edit_repeat) | ⌘G, F3 | F3 | F3
[尋找上一個](../../cmd/search/edit_repeat_back) | ⇧⌘G, ⇧F3 | ⇧F3 | SHIFT+F3
[尋找下一個字](../../cmd/search/find_next_word) | ⌥⌘G, ⌘F3 | ⌘F3 | Ctrl+F3
[尋找上一個字](../../cmd/search/find_prev_word) | ⌥⇧⌘G, ⇧⌘F3 | ⇧⌘F3 | CTRL+SHIFT+F3
[取消尋找醒目提示](../../cmd/search/erase_find_hilite) | ⌥F3 | ⌥F3 | ALT+F3
[取代](../../cmd/search/edit_replace) | ⌥⌘F | ⌘H | CTRL+H
[多檔尋找](../../cmd/search/grep) | ⇧⌘F | ⇧⌘F | CTRL+SHIFT+F
[多檔取代](../../cmd/search/replace_in_files) | ⌥⇧⌘F | ⇧⌘H | CTRL+SHIFT+H
[將焦點設在搜尋工具列](../../cmd/search/focus_find_bar) | ⌘D | ⌘D | CTRL+D
[將焦點設在篩選工具列](../../cmd/search/focus_filter_bar) | ⇧⌘D | ⇧⌘D | CTRL+SHIFT+D
[尋找下一個警告/Unicode 字元](../../cmd/search/find_next_unicode) | F9 | F9 | F9
[尋找上一個警告/Unicode 字元](../../cmd/search/find_prev_unicode) | ⇧F9 | ⇧F9 | SHIFT+F9
[取消 Unicode 醒目提示](../../cmd/search/erase_unicode_hilite) | ⌥F9 | ⌥F9 | ALT+F9
[下一個拼字錯誤](../../cmd/edit/spell_next) | ⌘; | ⌘M | CTRL+M
[上一個拼字錯誤](../../cmd/edit/spell_prev) | ⌥⌘; | ⇧⌘M | CTRL+SHIFT+M
[跳躍到下一個](../../cmd/edit/jump_next) | ⌘', F4 | F4 | F4
[跳躍到上一個](../../cmd/edit/jump_prev) | ⇧⌘', ⇧F4 | ⇧F4 | SHIFT+F4
[跳躍至標籤](../../cmd/edit/tag_jump) | ⌃⌘J, F10 | F10 | F10
[快速啟動](../../cmd/tools/search_all_commands) | ⌘K | ⌘K | CTRL+Q
[搜尋命令指令](../../cmd/tools/ql_commands) | ⇧⌘C | ⇧⌘C | CTRL+SHIFT+C
[搜尋選項指令](../../cmd/tools/ql_options) | ⇧⌘O | ⇧⌘O | CTRL+SHIFT+O
[搜尋符號指令](../../cmd/search/ql_symbols) | 無 | 無 | CTRL+SHIFT+S

### 檢視和視窗

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[不換行](../../cmd/view/wrap_none) | ⌘1 | ⌘1 | CTRL+1
[按字元換行](../../cmd/view/wrap_by_char) | ⌘2 | ⌘2 | CTRL+2
[按視窗換行](../../cmd/view/wrap_by_window) | ⌘3 | ⌘3 | CTRL+3
[按頁面換行](../../cmd/view/wrap_by_paper) | ⌘4 | ⌘4 | CTRL+4
[重設字型大小](../../cmd/view/reset_font_size) | ⌘0 | ⌘0 | CTRL+0
[輸出列](../../cmd/view/view_output) | ⌥⌘2 | ⌥⌘2 | ALT+2
[版面配置](../../cmd/view/layout1) | ⌃⌘L, F11 | F11 | F11
[選取組態 (快顯功能表)](../../cmd/tools/config_popup) | ⇧F11 | ⇧F11 | SHIFT + F11
[自訂列選項](../../cmd/window/pane_menu) | ⌥⌘. | ⌥⌘. | ALT+.
[分割](../../cmd/window/window_split) | ⌘F12 | ⌘F12 | CTRL+F12
[移除分割](../../cmd/window/window_delete_panes) | ⇧F12 | ⇧F12 | SHIFT+F12
[切換水平分割](../../cmd/window/window_split_horz_toggle) | ⌥⌘- | ⌘- | CTRL + -
[下一窗格](../../cmd/window/next_pane) | F6 | F6 | F6
[上一窗格](../../cmd/window/prev_pane) | ⇧F6 | ⇧F6 | SHIFT+F6
[下一個](../../cmd/window/next_window) | ⌃⇥ | ⌃⇥ | CTRL+TAB
[上一個](../../cmd/window/prev_window) | ⌃⇧⇥ | ⌃⇧⇥ | CTRL+SHIFT+TAB
[右邊的文件](../../cmd/window/right_doc) | ⇧⌘], ⌘F6 | ⌘F6 | CTRL + F6
[左邊的文件](../../cmd/window/left_doc) | ⇧⌘[, ⇧⌘F6 | ⇧⌘F6 | CTRL + SHIFT + F6
[搜尋說明主題](../../cmd/help/help_finder) | ⌘?, ⌘F1 | ⌘?, ⌘F1 | CTRL+F1
[尋找巨集關鍵字](../../cmd/macros/macro_help_word) | F1 | F1 | F1

### 比較

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[下一更改](../../cmd/diff/compare_next) | ⌃⌘↓, F7 | F7 | F7
[上一更改](../../cmd/diff/compare_prev) | ⌃⌘↑, ⇧F7 | ⇧F7 | SHIFT+F7
[下一個變更的字元](../../cmd/diff/compare_next_char) | ⌘F7 | ⌘F7 | CTRL+F7
[上一個變更的字元](../../cmd/diff/compare_prev_char) | ⇧⌘F7 | ⇧⌘F7 | CTRL+SHIFT+F7
[重新掃描](../../cmd/diff/compare_rescan) | F5 | F5 | **F5**

### 選取

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[選取字元](../../cmd/edit/select_char) | F8 | F8 | F8
[選擇行](../../cmd/edit/select_line) | ⌘F8 | ⌘F8 | CTRL+F8
[垂直選取](../../cmd/edit/select_box) | ⇧⌘F8 | ⇧⌘F8 | CTRL+Shift+F8
[選取單字](../../cmd/edit/select_word) | ⌥F8 | ⌥F8 | ALT+F8
[交換開始位置和結束位置](../../cmd/edit/switch_start_end_select) | ⇧F8 | ⇧F8 | Shift + F8
[向上延伸一行 (垂直選取模式)](../../cmd/edit/box_extend_up) | ⌃⇧↑ | ⌥⌘↑ | ALT+CTRL+向上鍵
[向下延伸一行 (垂直選取模式)](../../cmd/edit/box_extend_down) | ⌃⇧↓ | ⌥⌘↓ | ALT+CTRL+向下鍵
[向左延伸一個字元 (垂直選取模式)](../../cmd/edit/box_extend_left) | ⌃⇧← | ⌥⌘← | ALT+CTRL+向左鍵
[向右延伸一個字元 (垂直選取模式)](../../cmd/edit/box_extend_right) | ⌃⇧→ | ⌥⌘→ | ALT+CTRL+向右鍵
[取消多重選取最上方的選取](../../cmd/edit/cancel_top_sel) | ⌃⌥⌘↓ | ⌥⇧⌘↓ | ALT+CTRL+SHIFT+向下鍵
[取消多重選取最下方的選取](../../cmd/edit/cancel_bottom_sel) | ⌃⌥⌘↑ | ⌥⇧⌘↑ | ALT+CTRL+SHIFT+向上鍵
[取消](../../cmd/edit/escape) | Esc | Esc | ESC

### 游標移動和刪除

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[左移一個字元](../../cmd/edit/left) | ←, ⌃B | ←, ⌃B | 向左鍵
[右移一個字元](../../cmd/edit/right) | →, ⌃F | →, ⌃F | 向右鍵
[上一行](../../cmd/edit/up) | ↑, ⌃P | ↑, ⌃P | 上移箭頭
[下一行](../../cmd/edit/down) | ↓, ⌃N | ↓, ⌃N | 下移箭頭
[向左延伸選取字元](../../cmd/edit/shift_left) | ⇧← | ⇧← | SHIFT + LEFT ARROW
[向右延伸選取字元](../../cmd/edit/shift_right) | ⇧→ | ⇧→ | SHIFT+RIGHT ARROW
[延伸選取到上一行](../../cmd/edit/shift_up) | ⇧↑ | ⇧↑ | Shift+向上鍵
[延伸選取到下一行](../../cmd/edit/shift_down) | ⇧↓ | ⇧↓ | SHIFT+向下鍵
[左移一個單字](../../cmd/edit/left_word) | ⌥← | ⌘← | CTRL+LEFT ARROW
[右移一個單字](../../cmd/edit/right_word) | ⌥→ | ⌘→ | CTRL+向右鍵
[向左延伸選取單字](../../cmd/edit/shift_left_word) | ⌥⇧← | ⇧⌘← | CTRL+SHIFT+LEFT ARROW
[向右延伸選取單字](../../cmd/edit/shift_right_word) | ⌥⇧→ | ⇧⌘→ | CTRL+SHIFT+向右鍵
[移至行首或文字開頭](../../cmd/edit/home_text) | Home | Home | HOME
[延伸選取到行首或文字開頭](../../cmd/edit/shift_home_text) | ⇧Home | ⇧Home | SHIFT+HOME
[移至行尾](../../cmd/edit/end) | ⌘→, End | End | END
[延伸選取到行尾](../../cmd/edit/shift_end) | ⇧⌘→, ⇧End | ⇧End | SHIFT+END
[移至行首](../../cmd/edit/home) | ⌘← | ⌥⌘Home | ALT+CTRL+HOME
[移至邏輯行行首](../../cmd/edit/logical_home) | ⌥↑, ⌃A | ⌥Home | ALT+HOME
[移至邏輯行行尾](../../cmd/edit/logical_end) | ⌥↓, ⌃E | ⌥End | ALT+END
[延伸選取到邏輯行行首](../../cmd/edit/shift_logical_home) | ⌥⇧↑ | ⌥⇧Home | ALT+SHIFT+HOME
[延伸選取到邏輯行行尾](../../cmd/edit/shift_logical_end) | ⌥⇧↓ | ⌥⇧End | ALT+SHIFT+END
[上一個邏輯行](../../cmd/edit/prev_logical_line) | ⌘Page Up | ⌘Page Up | CTRL+PAGE UP
[下一個邏輯行](../../cmd/edit/next_logical_line) | ⌘Page Down | ⌘Page Down | CTRL+PAGE DOWN
[文件頂部](../../cmd/edit/top) | ⌘↑, ⌘Home | ⌘Home | CTRL+HOME
[文件底部](../../cmd/edit/bottom) | ⌘↓, ⌘End | ⌘End | CTRL+END
[延伸選取到文件頂部](../../cmd/edit/shift_top) | ⇧⌘↑, ⇧⌘Home | ⇧⌘Home | CTRL+SHIFT+HOME
[延伸選取到文件底部](../../cmd/edit/shift_bottom) | ⇧⌘↓, ⇧⌘End | ⇧⌘End | CTRL+SHIFT+END
[上一頁](../../cmd/edit/pageup) | ⌥Page Up | Page Up | PAGE UP
[下一頁](../../cmd/edit/pagedown) | ⌥Page Down | Page Down | PAGE DOWN
[延伸選取到上一頁](../../cmd/edit/shift_pageup) | ⇧Page Up | ⇧Page Up | SHIFT+PAGE UP
[延伸選取到下一頁](../../cmd/edit/shift_pagedown) | ⇧Page Down | ⇧Page Down | SHIFT+PAGE DOWN
[視窗頂部](../../cmd/edit/window_top) | ⌃⌥Page Up | ⌥Page Up | ALT+PAGE UP
[視窗底部](../../cmd/edit/window_bottom) | ⌃⌥Page Down | ⌥Page Down | ALT+PAGE DOWN
[向上捲動一行](../../cmd/window/scroll_up) | ⌥⌘↑ | ⌘↑ | CTRL+向上鍵
[向下捲動一行](../../cmd/window/scroll_down) | ⌥⌘↓ | ⌘↓ | CTRL+向下鍵
[上邊緣 (僅限儲存格選取模式)](../../cmd/csv/top_edge) | 無 | 無 | CTRL+向上鍵 (僅限儲存格選取模式)
[下邊緣 (僅限儲存格選取模式)](../../cmd/csv/bottom_edge) | 無 | 無 | CTRL+向下鍵 (僅限儲存格選取模式)
[左邊緣 (僅限儲存格選取模式)](../../cmd/csv/left_edge) | 無 | 無 | CTRL+向左鍵 (僅限儲存格選取模式)
[右邊緣 (僅限儲存格選取模式)](../../cmd/csv/right_edge) | 無 | 無 | CTRL+向右鍵 (僅限儲存格選取模式)
[延伸到上邊緣 (僅限儲存格選取模式)](../../cmd/csv/shift_top_edge) | 無 | 無 | CTRL+SHIFT+向上鍵 (僅限儲存格選取模式)
[延伸到下邊緣 (僅限儲存格選取模式)](../../cmd/csv/shift_bottom_edge) | 無 | 無 | CTRL+SHIFT+向下鍵 (僅限儲存格選取模式)
[延伸到左邊緣 (僅限儲存格選取模式)](../../cmd/csv/shift_left_edge) | 無 | 無 | CTRL+SHIFT+向左鍵 (僅限儲存格選取模式)
[延伸到右邊緣 (僅限儲存格選取模式)](../../cmd/csv/shift_right_edge) | 無 | 無 | CTRL+SHIFT+向右鍵 (僅限儲存格選取模式)
[編輯儲存格 (僅限儲存格選取模式)](../../cmd/csv/csv_edit_cell) | 無 | 無 | F2 (僅限儲存格選取模式)
[清除內容 (僅限儲存格選取模式)](../../cmd/csv/clear_contents) | 無 | 無 | **DELETE** 鍵 (僅限儲存格選取模式)
[上一個儲存格](../../cmd/csv/prev_cell) | ⌃⌥← | ⌥⇧← | ALT+SHIFT+向左鍵
[下一個儲存格](../../cmd/csv/next_cell) | ⌃⌥→ | ⌥⇧→ | ALT+SHIFT+向右鍵
[上一節點](../../cmd/edit/outline_prev_node) | ⌃⌥↑ | ⌥↑ | Alt+Up
[下一節點](../../cmd/edit/outline_next_node) | ⌃⌥↓ | ⌥↓ | Alt+Down
[延伸選取到上一節點](../../cmd/edit/shift_prev_node) | ⌃⌥⇧↑ | ⌥⇧↑ | Alt+Shift+Up
[延伸選取到下一節點](../../cmd/edit/shift_next_node) | ⌃⌥⇧↓ | ⌥⇧↓ | Alt+Shift+Down
[刪除左側字元](../../cmd/edit/back) | ⌫, ⌃H | ⌫ | Backspace
[刪除](../../cmd/edit/delete) | ⌦, ⌃D | ⌦, ⇧⌫ | SHIFT+BACKSPACE 或 DELETE
[刪除左側單字](../../cmd/edit/delete_left_word) | ⌥⌫ | ⌘⌫ | CTRL+BACKSPACE
[刪除右側單字](../../cmd/edit/delete_right_word) | ⌥⌦ | ⌘⌦ | CTRL+DELETE
[刪除單字](../../cmd/edit/delete_word) | ⌥⇧⌦ | ⇧⌘⌦ | CTRL+SHIFT+DELETE
[Tab鍵或增加行縮排](../../cmd/edit/tab) | ⇥ | ⇥ | TAB
[左移Tab鍵或減少行縮排](../../cmd/edit/shift_tab) | ⇧⇥ | 無 | 無

### 巨集

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[開始/停止巨集記錄](../../cmd/macros/quick_macro_record) | ⌃⇧R | ⌃⇧R | CTRL+SHIFT+R
[執行巨集](../../cmd/macros/quick_macro_run) | ⌃⇧P | ⌃⇧P | CTRL+SHIFT+P

### 工具

命令 | Mac 預設 | Windows 樣式 | EmEditor for Windows
--|--|--|--
[終止工具作業](../../cmd/tools/terminate_tool) | 無 | 無 | CTRL+BREAK
[切換輸入法](../../cmd/edit/toggle_ime) | 無 | 無 | CTRL+F11
[使用者功能表 (1)](../../cmd/tools/user_menu1) | 無 | 無 | CTRL + K
