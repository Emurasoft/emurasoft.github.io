# 命令 ID 清單

本頁列出所有命令的 ID。若要尋找命令，請在瀏覽器中按下 CTRL+F。若要執行命令，請在外掛程式中使用 [Editor\_ExecCommand](../macro/editor_execcommand)，或在巨集中使用 [ExecuteCommandByID](../../macro/editor/editor_executecommandbyid)。

如果某一行包含兩個數字，則該命令是包含多個項目的清單，例如最近使用的檔案。第一個項目請加上 0，第二個項目請加上 1，依此類推。

## 檔案類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3843 | `EEID_FILE_SAVE_ALL_AS` | [用指定編碼全部儲存命令](../../cmd/file/file_save_all_as) |
| 3924 | `EEID_WORKSPACE_OPEN` | [開啟工作區命令](../../cmd/file/workspace_open) |
| 3925 | `EEID_WORKSPACE_SAVE_AS` | [另存新工作區命令](../../cmd/file/workspace_save_as) |
| 3926 | `EEID_WORKSPACE_SAVE_CURRENT` | [儲存工作區命令](../../cmd/file/workspace_save_current) |
| 3934 | `EEID_SAVE_CLOSE_DESKTOP` | [儲存並全部關閉(僅目前的桌面) 命令](../../cmd/file/save_close_desktop) |
| 3935 | `EEID_CLOSE_DESKTOP` | [全部關閉 (僅目前的桌面) 命令](../../cmd/file/close_desktop) |
| 3936 | `EEID_QUIT_DESKTOP` | [全部關閉不儲存 (僅目前的桌面) 命令](../../cmd/file/quit_desktop) |
| 3937 | `EEID_SAVE_WORKSPACE_CLOSE_DESKTOP` | [儲存工作區與所有檔案並全部關閉(僅目前的桌面) 命令](../../cmd/file/save_workspace_close_desktop) |
| 3938 | `EEID_SAVE_WORKSPACE_QUIT_DESKTOP` | [儲存工作區並全部關閉(僅目前的桌面) 命令](../../cmd/file/save_workspace_quit_desktop) |
| 4051 | `EEID_ADVANCED_OPEN` | [進階開啟命令](../../cmd/file/advanced_open) |
| 4096 | `EEID_FILE_NEW` | [新文字檔命令](../../cmd/file/file_new) |
| 4097 | `EEID_FILE_OPEN` | [開啟命令](../../cmd/file/file_open) |
| 4098 | `EEID_FILE_CLOSE_OPEN` | [關閉並開啟命令](../../cmd/file/file_close_open) |
| 4099 | `EEID_FILE_SAVE` | [儲存命令](../../cmd/file/file_save) |
| 4100 | `EEID_FILE_SAVE_AS` | [另存新檔命令](../../cmd/file/file_save_as) |
| 4101 | `EEID_FILE_SAVE_ALL` | [全部儲存命令](../../cmd/file/file_save_all) |
| 4102 | `EEID_FILE_SAVE_ANSI` | [存為系統預設編碼命令](../../cmd/file/file_save_ansi) |
| 4103 | `EEID_FILE_SAVE_JIS` | [儲存為日文 JIS 命令](../../cmd/file/file_save_jis) |
| 4104 | `EEID_FILE_SAVE_EUC` | [儲存為日文 EUC 命令](../../cmd/file/file_save_euc) |
| 4105 | `EEID_SAVE_AS_CRLF` | [換行字元儲存為CR+LF 命令](../../cmd/file/save_as_crlf) |
| 4106 | `EEID_SAVE_AS_CR` | [僅儲存換行字元為CR 命令](../../cmd/file/save_as_cr) |
| 4107 | `EEID_SAVE_AS_LF` | [僅儲存換行字元為LF 命令](../../cmd/file/save_as_lf) |
| 4109 | `EEID_FILE_RELOAD` | [重新載入相同編碼命令](../../cmd/file/file_reload) |
| 4110 | `EEID_FILE_RELOAD_ANSI` | [重新載入系統預設編碼命令](../../cmd/file/file_reload_ansi) |
| 4111 | `EEID_FILE_RELOAD_JIS` | [以日文 JIS重新載入 命令](../../cmd/file/file_reload_jis) |
| 4112 | `EEID_FILE_RELOAD_EUC` | [以日文 EUC重新載入 命令](../../cmd/file/file_reload_euc) |
| 4114 | `EEID_FILE_PRINT` | [列印命令](../../cmd/file/file_print) |
| 4115 | `EEID_FILE_PRINT_DIRECT` | [立即列印命令](../../cmd/file/file_print_direct) |
| 4116 | `EEID_FILE_SAVE_EXIT` | [儲存並關閉命令](../../cmd/file/file_save_exit) |
| 4117 | `EEID_APP_EXIT` | [關閉命令](../../cmd/file/app_exit) |
| 4118 | `EEID_SAVE_EXIT_ALL` | [儲存並全部關閉命令](../../cmd/file/save_exit_all) |
| 4119 | `EEID_EXIT_ALL` | [全部關閉命令](../../cmd/file/exit_all) |
| 4120 | `EEID_APP_QUIT` | [直接關閉(不儲存)命令](../../cmd/file/app_quit) |
| 4121 | `EEID_NEW_TRAY_ICON` | [顯示系統匣圖示命令 {{win}}](../../cmd/file/new_tray_icon) |
| 4123 | `EEID_FILE_NEW_PASTE` | [新增並貼上命令](../../cmd/file/file_new_paste) |
| 4252 | `EEID_FILE_SAVE_RENAME` | [重新命名命令](../../cmd/file/file_save_rename) |
| 4254 | `EEID_FILE_SAVE_UNICODE` | [儲存為 UTF-16LE 命令](../../cmd/file/file_save_unicode) |
| 4255 | `EEID_FILE_SAVE_UTF8` | [儲存為 UTF-8 命令](../../cmd/file/file_save_utf8) |
| 4256 | `EEID_FILE_SAVE_UTF7` | [儲存為 UTF-7 命令](../../cmd/file/file_save_utf7) |
| 4257 | `EEID_FILE_RELOAD_UNICODE` | [使用 UTF-16LE 重新載入 命令](../../cmd/file/file_reload_unicode) |
| 4258 | `EEID_FILE_RELOAD_UTF8` | [使用 UTF-8 重新載入 命令](../../cmd/file/file_reload_utf8) |
| 4259 | `EEID_FILE_RELOAD_UTF7` | [使用 UTF-7 重新載入 命令](../../cmd/file/file_reload_utf7) |
| 4260 | `EEID_FILE_SAVE_UNICODE_BIGENDIAN` | [儲存為 UTF-16BE 命令](../../cmd/file/file_save_unicode_bigendian) |
| 4261 | `EEID_FILE_RELOAD_UNICODE_BIGENDIAN` | [使用 UTF-16BE 重新載入 命令](../../cmd/file/file_reload_unicode_bigendian) |
| 4263 | `EEID_FILE_RELOAD_932` | [使用日文 Shift JIS 重新載入 命令](../../cmd/file/file_reload_932) |
| 4265 | `EEID_FILE_SAVE_932` | [儲存為日文 Shift JIS 命令](../../cmd/file/file_save_932) |
| 4271 | `EEID_NEW_PASTE_PREFIX` | [新增檔案並貼為引文命令](../../cmd/file/file_new_paste_prefix) |
| 4272 | `EEID_NEW_PASTE_PREFIX_RETURN` | [新增檔案，貼為引文並包含換行字元命令](../../cmd/file/file_new_paste_prefix_return) |
| 4279 | `EEID_FILE_RELOAD_DETECT_ALL` | [重新載入並偵測全部命令](../../cmd/file/file_reload_detect_all) |
| 4281 | `EEID_NEW_CONFIG_POPUP` | [新增 (快顯功能表) 命令](../../cmd/file/new_config_popup) |
| 4283 | `EEID_RELOAD_POPUP` | [重新載入 (快顯功能表) 命令](../../cmd/file/reload_popup) |
| 4286 | `EEID_PRINT_PREVIEW` | [列印預覽命令](../../cmd/file/print_preview) |
| 4326 | `EEID_COPY_FILE_PATH` | [複製路徑命令](../../cmd/file/copy_file_path) |
| 4327 | `EEID_COPY_FILE_DIR` | [複製資料夾路徑命令](../../cmd/file/copy_file_dir) |
| 4329 | `EEID_LOAD_WORKSPACE` | [還原預設工作區命令](../../cmd/file/load_workspace) |
| 4330 | `EEID_SAVE_WORKSPACE` | [儲存預設工作區命令](../../cmd/file/save_workspace) |
| 4331 | `EEID_SAVE_WORKSPACE_EXIT_ALL` | [儲存工作區與所有檔案並全部關閉命令](../../cmd/file/save_workspace_exit_all) |
| 4332 | `EEID_SAVE_WORKSPACE_QUIT_ALL` | [儲存工作區並全部關閉命令](../../cmd/file/save_workspace_quit_all) |
| 4363 | `EEID_QUIT_ALL` | [全部關閉不儲存命令](../../cmd/file/quit_all) |
| 4384 | `EEID_CLOSE_ALL_OTHERS` | [關閉所有其他項命令](../../cmd/file/close_all_others) |
| 4438 | `EEID_FILE_RELOAD_BINARY` | [使用二進位編碼重新載入(ASCII 檢視) 命令](../../cmd/file/file_reload_binary) |
| 4439 | `EEID_FILE_RELOAD_HEX` | [使用二進位編碼重新載入(十六進位檢視) 命令](../../cmd/file/file_reload_hex) |
| 4440 | `EEID_FILE_SAVE_BINARY` | [使用二進位編碼儲存(ASCII 檢視) 命令](../../cmd/file/file_save_binary) |
| 4441 | `EEID_FILE_SAVE_HEX` | [使用二進位編碼儲存(十六進位檢視) 命令](../../cmd/file/file_save_hex) |
| 4450 | `EEID_ERASE_WORKSPACE` | [清除預設工作區命令](../../cmd/file/erase_workspace) |
| 4483 | `EEID_SAVE_UTF16LE_SIGN` | [儲存為帶簽名的 UTF-16LE 命令](../../cmd/file/save_utf16le_sign) |
| 4484 | `EEID_SAVE_UTF16LE_NOSIGN` | [儲存為不帶簽名的 UTF-16LE 命令](../../cmd/file/save_utf16le_nosign) |
| 4485 | `EEID_SAVE_UTF16BE_SIGN` | [儲存為帶簽名的 UTF-16BE 命令](../../cmd/file/save_utf16be_sign) |
| 4486 | `EEID_SAVE_UTF16BE_NOSIGN` | [儲存為不帶簽名的 UTF-16BE 命令](../../cmd/file/save_utf16be_nosign) |
| 4487 | `EEID_SAVE_UTF8_SIGN` | [儲存為帶簽名的 UTF-8 命令](../../cmd/file/save_utf8_sign) |
| 4488 | `EEID_SAVE_UTF8_NOSIGN` | [儲存為不帶簽名的 UTF-8 命令](../../cmd/file/save_utf8_nosign) |
| 4583 | `EEID_MOST_RECENT_CLOSED_FILE` | [最後關閉的檔案命令](../../cmd/file/most_recent_closed_file) |
| 4609–4672 | `EEID_FILE_MRU_FILE1 ... + 63` | [最近使用的文件清單命令](../../cmd/file/file_mru_file1) |
| 4800–4863 | `EEID_RECENT_CLOSED_FILE1 ... + 63` | [最近關閉的檔案命令](../../cmd/file/recent_closed_file1) |
| 4992–5055 | `EEID_FILE_MRU_FOLDER1 ... + 63` | [最近使用的資料夾清單命令](../../cmd/file/file_mru_folder1) |
| 6656–6911 | `EEID_FILE_RELOAD_DEFINED ... + 255` | [要重新載入的編碼清單命令](../../cmd/file/file_reload_defined) |
| 7168–7423 | `EEID_FILE_NEW_CONFIG ... + 255` | [新增組態清單命令](../../cmd/file/file_new_config) |
| 7680–7935 | `EEID_FILE_SAVE_DEFINED ... + 255` | [要儲存的編碼清單命令](../../cmd/file/file_save_defined) |
| 22784–22847 | `EEID_WORKSPACE_RECENT_FILE1 ... + 63` | [最近使用的工作區命令](../../cmd/file/workspace_recent_file1) |
| 23246 | `EEID_CLOSE_TAB` | [關閉索引標籤命令](../../cmd/file/close_tab) |
| 23250 | `EEID_ADD_TO_FAVORITES` | [新增到我的最愛命令](../../cmd/file/add_to_favorites) |
| 23279 | `EEID_FILE_VERIFY` | [驗證命令](../../cmd/file/file_verify) |
| 23291 | `EEID_FAST_VIEW_SAVE_DIFF` | [儲存差異命令](../../cmd/file/fast_view_save_diff) |
| 23292 | `EEID_FAST_VIEW_LOAD_DIFF` | [載入差異命令](../../cmd/file/fast_view_load_diff) |
| 23293 | `EEID_FAST_VIEW_DISCARD_DIFF` | [捨棄差異命令](../../cmd/file/fast_view_discard_diff) |
| 28928 | `EEID_FAVORITE_FILE1` | [要開啟的我的最愛檔案命令](../../cmd/file/favorite_file1) |

## 編輯類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3846 | `EEID_REPEAT_LAST_COMMAND` | [重複上一個命令命令](../../cmd/edit/repeat_last_command) |
| 3848 | `EEID_SELECT_BEGIN_LINES` | [選取行首命令](../../cmd/edit/select_begin_lines) |
| 3849 | `EEID_SELECT_END_LINES` | [選取行尾命令](../../cmd/edit/select_end_lines) |
| 3850 | `EEID_SWITCH_START_END_SELECT` | [交換開始位置和結束位置命令](../../cmd/edit/switch_start_end_select) |
| 3858 | `EEID_MOVE_LINE_UP` | [將此行上移命令](../../cmd/edit/move_line_up) |
| 3859 | `EEID_MOVE_LINE_DOWN` | [將此行下移命令](../../cmd/edit/move_line_down) |
| 3879 | `EEID_OUTLINE_SYNC_BAR_TO_GUIDE` | [同步大綱顯示條和大綱導引命令](../../cmd/edit/outline_sync_bar_to_guide) |
| 3889 | `EEID_VERTICAL_SELECTION` | [垂直選取命令](../../cmd/edit/vertical_selection) |
| 3929 | `EEID_FILTER_WORD` | [用選取範圍或游標處的單字篩選](../../cmd/edit/filter_word) |
| 3947 | `EEID_CLEAR_VISIT_HISTORY` | [清除已瀏覽的連結記錄命令](../../cmd/edit/clear_visit_history) |
| 3961 | `EEID_DELETE_COMPLETE` | [完全刪除命令](../../cmd/edit/delete_complete) |
| 3962 | `EEID_DELETE_COLUMN` | [刪除欄命令](../../cmd/edit/delete_column) |
| 3963 | `EEID_CUT_COLUMN` | [剪下欄命令](../../cmd/edit/cut_column) |
| 3964 | `EEID_COPY_COLUMN` | [複製欄命令](../../cmd/edit/copy_column) |
| 3974 | `EEID_FILTER_OUT_WORD` | [篩選除外命令](../../cmd/edit/filter_out_word) |
| 3979 | `EEID_AUTO_COPY` | [自動複製命令](../../cmd/edit/auto_copy) |
| 3980 | `EEID_UNDO_ALL` | [全部復原命令](../../cmd/edit/undo_all) |
| 3981 | `EEID_REDO_ALL` | [全部重做命令](../../cmd/edit/redo_all) |
| 3982 | `EEID_UNDO_HISTORY` | [復原/重做歷史命令](../../cmd/edit/undo_history) |
| 3983 | `EEID_FILTER_COLUMN` | [在欄中篩選命令](../../cmd/edit/filter_column) |
| 3990 | `EEID_CSV_VALIDATE` | [語法檢查命令](../../cmd/edit/csv_validate) |
| 3994 | `EEID_MOVE_COLUMN_RIGHT` | [向右移動資料欄命令](../../cmd/edit/move_column_right) |
| 3995 | `EEID_MOVE_COLUMN_LEFT` | [向左移動資料欄命令](../../cmd/edit/move_column_left) |
| 4012 | `EEID_FILTER_OUT_COLUMN` | [在欄中篩選除外命令](../../cmd/edit/filter_out_column) |
| 4025 | `EEID_BOX_EXTEND_RIGHT` | [向右延伸一個字元 (垂直選取模式)命令](../../cmd/edit/box_extend_right) |
| 4026 | `EEID_BOX_EXTEND_LEFT` | [向左延伸一個字元 (垂直選取模式)命令](../../cmd/edit/box_extend_left) |
| 4027 | `EEID_BOX_EXTEND_UP` | [向上延伸一行 (垂直選取模式)命令](../../cmd/edit/box_extend_up) |
| 4028 | `EEID_BOX_EXTEND_DOWN` | [向下延伸一行 (垂直選取模式)命令](../../cmd/edit/box_extend_down) |
| 4030 | `EEID_CANCEL_TOP_SEL` | [取消多重選取最上方的選取命令](../../cmd/edit/cancel_top_sel) |
| 4031 | `EEID_CANCEL_BOTTOM_SEL` | [取消多重選取最下方的選取命令](../../cmd/edit/cancel_bottom_sel) |
| 4045 | `EEID_CLIPBOARD_HISTORY` | [顯示剪貼簿記錄命令](../../cmd/edit/clipboard_history) |
| 4063 | `EEID_CLEAR_UNDO_REDO_HISTORY` | [清除所有復原/重做歷史命令](../../cmd/edit/clear_undo_redo_history) |
| 4065 | `EEID_INVERT_SELECTION` | [反向選取命令](../../cmd/edit/invert_selection) |
| 4071 | `EEID_PASTE_HTML` | [貼上為 HTML 命令](../../cmd/edit/paste_html) |
| 4075 | `EEID_REPEAT_STEPS` | [重複步驟命令](../../cmd/edit/repeat_steps) |
| 4113 | `EEID_READ_ONLY` | [唯讀命令](../../cmd/edit/read_only) |
| 4124 | `EEID_EDIT_UNDO` | [復原命令](../../cmd/edit/edit_undo) |
| 4125 | `EEID_EDIT_REDO` | [重做命令](../../cmd/edit/edit_redo) |
| 4126 | `EEID_EDIT_CUT` | [剪下命令](../../cmd/edit/edit_cut) |
| 4127 | `EEID_EDIT_COPY` | [複製命令](../../cmd/edit/edit_copy) |
| 4128 | `EEID_EDIT_COPY_DESELECT` | [複製並取消選取命令](../../cmd/edit/edit_copy_deselect) |
| 4129 | `EEID_EDIT_PASTE` | [貼上命令](../../cmd/edit/edit_paste) |
| 4130 | `EEID_EDIT_COPY_PREFIX` | [複製為引用文字命令](../../cmd/edit/edit_copy_prefix) |
| 4131 | `EEID_EDIT_COPY_PREFIX_DESELECT` | [複製為引用文字並取消選取命令](../../cmd/edit/edit_copy_prefix_deselect) |
| 4132 | `EEID_PASTE_PREFIX` | [貼為引文命令](../../cmd/edit/paste_prefix) |
| 4133 | `EEID_PASTE_RETURN` | [貼上包含換行字元命令](../../cmd/edit/paste_return) |
| 4134 | `EEID_PASTE_PREFIX_RETURN` | [貼為引文並包含換行字元命令](../../cmd/edit/paste_prefix_return) |
| 4135 | `EEID_DELETE` | [刪除命令](../../cmd/edit/delete) |
| 4136 | `EEID_EDIT_SELECT_ALL` | [全部選取命令](../../cmd/edit/edit_select_all) |
| 4139 | `EEID_JUMP` | [跳躍命令](../../cmd/edit/jump) |
| 4140 | `EEID_EDIT_COPY_LINK` | [複製連結命令](../../cmd/edit/edit_copy_link) |
| 4141 | `EEID_LINK_OPEN` | [開啟連結命令](../../cmd/edit/link_open) |
| 4147 | `EEID_TAG_JUMP` | [跳躍至標籤命令](../../cmd/edit/tag_jump) |
| 4148 | `EEID_CONVERT` | [半形/全形轉換命令](../../cmd/edit/convert) |
| 4153 | `EEID_SELECT_CHAR` | [選取字元命令](../../cmd/edit/select_char) |
| 4154 | `EEID_SELECT_LINE` | [選擇行命令](../../cmd/edit/select_line) |
| 4155 | `EEID_SELECT_BOX` | [垂直選取命令](../../cmd/edit/select_box) |
| 4156 | `EEID_RIGHT` | [右移一個字元命令](../../cmd/edit/right) |
| 4157 | `EEID_LEFT` | [左移一個字元命令](../../cmd/edit/left) |
| 4158 | `EEID_RIGHT_WORD` | [右移一個單字命令](../../cmd/edit/right_word) |
| 4159 | `EEID_LEFT_WORD` | [左移一個單字命令](../../cmd/edit/left_word) |
| 4160 | `EEID_UP` | [上一行命令](../../cmd/edit/up) |
| 4161 | `EEID_DOWN` | [下一行命令](../../cmd/edit/down) |
| 4162 | `EEID_PAGEUP` | [上一頁命令](../../cmd/edit/pageup) |
| 4163 | `EEID_PAGEDOWN` | [下一頁命令](../../cmd/edit/pagedown) |
| 4164 | `EEID_HOME` | [移至行首命令](../../cmd/edit/home) |
| 4165 | `EEID_LOGICAL_HOME` | [移至邏輯行行首命令](../../cmd/edit/logical_home) |
| 4166 | `EEID_END` | [移至行尾命令](../../cmd/edit/end) |
| 4167 | `EEID_LOGICAL_END` | [移至邏輯行行尾命令](../../cmd/edit/logical_end) |
| 4168 | `EEID_TOP` | [文件頂部命令](../../cmd/edit/top) |
| 4169 | `EEID_BOTTOM` | [文件底部命令](../../cmd/edit/bottom) |
| 4172 | `EEID_SHIFT_RIGHT` | [向右延伸選取字元命令](../../cmd/edit/shift_right) |
| 4173 | `EEID_SHIFT_LEFT` | [向左延伸選取字元命令](../../cmd/edit/shift_left) |
| 4174 | `EEID_SHIFT_RIGHT_WORD` | [向右延伸選取單字命令](../../cmd/edit/shift_right_word) |
| 4175 | `EEID_SHIFT_LEFT_WORD` | [向左延伸選取單字命令](../../cmd/edit/shift_left_word) |
| 4176 | `EEID_SHIFT_UP` | [延伸選取到上一行命令](../../cmd/edit/shift_up) |
| 4177 | `EEID_SHIFT_DOWN` | [延伸選取到下一行命令](../../cmd/edit/shift_down) |
| 4178 | `EEID_SHIFT_PAGEUP` | [延伸選取到上一頁命令](../../cmd/edit/shift_pageup) |
| 4179 | `EEID_SHIFT_PAGEDOWN` | [延伸選取到下一頁命令](../../cmd/edit/shift_pagedown) |
| 4180 | `EEID_SHIFT_HOME` | [延伸選取到行首命令](../../cmd/edit/shift_home) |
| 4181 | `EEID_SHIFT_LOGICAL_HOME` | [延伸選取到邏輯行行首命令](../../cmd/edit/shift_logical_home) |
| 4182 | `EEID_SHIFT_END` | [延伸選取到行尾命令](../../cmd/edit/shift_end) |
| 4183 | `EEID_SHIFT_LOGICAL_END` | [延伸選取到邏輯行行尾命令](../../cmd/edit/shift_logical_end) |
| 4184 | `EEID_SHIFT_TOP` | [延伸選取到文件頂部命令](../../cmd/edit/shift_top) |
| 4185 | `EEID_SHIFT_BOTTOM` | [延伸選取到文件底部命令](../../cmd/edit/shift_bottom) |
| 4186 | `EEID_BACK` | [刪除左側字元命令](../../cmd/edit/back) |
| 4187 | `EEID_ESCAPE` | [取消命令](../../cmd/edit/escape) |
| 4188 | `EEID_TAB` | [Tab鍵或增加行縮排命令](../../cmd/edit/tab) |
| 4189 | `EEID_SHIFT_TAB` | [左移Tab鍵或減少行縮排命令](../../cmd/edit/shift_tab) |
| 4190 | `EEID_DELETE_LINE` | [刪除行命令](../../cmd/edit/delete_line) |
| 4191 | `EEID_DELETE_RIGHT_LINE` | [刪除到行尾命令](../../cmd/edit/delete_right_line) |
| 4192 | `EEID_EDIT_COPY_LINE` | [複製行命令](../../cmd/edit/edit_copy_line) |
| 4193 | `EEID_EDIT_CUT_LINE` | [剪下行命令](../../cmd/edit/edit_cut_line) |
| 4194 | `EEID_DELETE_WORD` | [刪除單字命令](../../cmd/edit/delete_word) |
| 4198 | `EEID_TOGGLE_IME` | [切換輸入法命令 {{win}}](../../cmd/edit/toggle_ime) |
| 4251 | `EEID_SELECT_WORD` | [選取單字命令](../../cmd/edit/select_word) |
| 4253 | `EEID_TAB_TO_SPACE` | [將所有 Tab 轉換為空格命令](../../cmd/edit/tab_to_space) |
| 4262 | `EEID_EDIT_PASTE_ANSI` | [貼為系統預設編碼命令](../../cmd/edit/edit_paste_ansi) |
| 4268 | `EEID_NEXT_LOGICAL_LINE` | [下一個邏輯行命令](../../cmd/edit/next_logical_line) |
| 4269 | `EEID_PREV_LOGICAL_LINE` | [上一個邏輯行命令](../../cmd/edit/prev_logical_line) |
| 4275 | `EEID_DELETE_RIGHT_WORD` | [刪除右側單字命令](../../cmd/edit/delete_right_word) |
| 4276 | `EEID_NEXT_PAREN` | [尋找符合的括弧命令](../../cmd/edit/next_paren) |
| 4277 | `EEID_SHIFT_NEXT_PAREN` | [延伸選取到符合的括弧命令](../../cmd/edit/shift_next_paren) |
| 4278 | `EEID_TRIM_RIGHT` | [刪除行尾的空白命令](../../cmd/edit/trim_right) |
| 4280 | `EEID_DELETE_LEFT_WORD` | [刪除左側單字命令](../../cmd/edit/delete_left_word) |
| 4292 | `EEID_WINDOW_TOP` | [視窗頂部命令](../../cmd/edit/window_top) |
| 4293 | `EEID_WINDOW_BOTTOM` | [視窗底部命令](../../cmd/edit/window_bottom) |
| 4294 | `EEID_WINDOW_RIGHT` | [視窗右端命令](../../cmd/edit/window_right) |
| 4295 | `EEID_WINDOW_LEFT` | [視窗左端命令](../../cmd/edit/window_left) |
| 4296 | `EEID_HOME_TEXT` | [移至行首或文字開頭命令](../../cmd/edit/home_text) |
| 4297 | `EEID_SHIFT_HOME_TEXT` | [延伸選取到行首或文字開頭命令](../../cmd/edit/shift_home_text) |
| 4302 | `EEID_DELETE_LEFT_LINE` | [刪除到行首命令](../../cmd/edit/delete_left_line) |
| 4333 | `EEID_LOGICAL_HOME_TEXT` | [移至邏輯行行首或文字開頭命令](../../cmd/edit/logical_home_text) |
| 4334 | `EEID_SHIFT_LOGICAL_HOME_TEXT` | [延伸選取到邏輯行行首或文字開頭命令](../../cmd/edit/shift_logical_home_text) |
| 4345 | `EEID_MOVE_LAST_EDIT` | [移至上次的編輯位置命令](../../cmd/edit/move_last_edit) |
| 4355 | `EEID_SPACE_TO_TAB` | [將文件中的空格轉定位點命令](../../cmd/edit/space_to_tab) |
| 4410 | `EEID_OUTLINE_COLLAPSE_ALL` | [全部摺疊命令](../../cmd/edit/outline_collapse_all) |
| 4411 | `EEID_OUTLINE_EXPAND_ALL` | [全部展開命令](../../cmd/edit/outline_expand_all) |
| 4412 | `EEID_OUTLINE_TOGGLE_LINE` | [展開/摺疊目前的行命令](../../cmd/edit/outline_toggle_line) |
| 4413 | `EEID_OUTLINE_COLLAPSE_LINE` | [摺疊目前的行命令](../../cmd/edit/outline_collapse_line) |
| 4414 | `EEID_OUTLINE_EXPAND_LINE` | [展開目前的行命令](../../cmd/edit/outline_expand_line) |
| 4415 | `EEID_OUTLINE_NEXT_NODE` | [下一節點命令](../../cmd/edit/outline_next_node) |
| 4416 | `EEID_OUTLINE_PREV_NODE` | [上一節點命令](../../cmd/edit/outline_prev_node) |
| 4417 | `EEID_SHIFT_NEXT_NODE` | [延伸選取到下一節點命令](../../cmd/edit/shift_next_node) |
| 4418 | `EEID_SHIFT_PREV_NODE` | [延伸選取到上一節點命令](../../cmd/edit/shift_prev_node) |
| 4419 | `EEID_RESTORE_DELETED` | [還原已刪除的字串命令](../../cmd/edit/restore_deleted) |
| 4437 | `EEID_SELECT_LOGICAL_LINE` | [選取邏輯行命令](../../cmd/edit/select_logical_line) |
| 4442 | `EEID_JUMP_NEXT` | [跳躍到下一個命令](../../cmd/edit/jump_next) |
| 4443 | `EEID_JUMP_PREV` | [跳躍到上一個命令](../../cmd/edit/jump_prev) |
| 4444 | `EEID_EDIT_CUT_SEL` | [剪下選取範圍命令](../../cmd/edit/edit_cut_sel) |
| 4445 | `EEID_EDIT_COPY_SEL` | [複製選取範圍命令](../../cmd/edit/edit_copy_sel) |
| 4454 | `EEID_PASTE_HISTORY` | [循環貼上命令](../../cmd/edit/paste_history) |
| 4456 | `EEID_NARROWING_TOGGLE` | [啟用/停用僅編輯選定區域模式命令](../../cmd/edit/narrowing_toggle) |
| 4457 | `EEID_NARROWING_ON` | [啟用僅編輯選定區域模式命令](../../cmd/edit/narrowing_on) |
| 4458 | `EEID_NARROWING_OFF` | [停用僅編輯選定區域模式命令](../../cmd/edit/narrowing_off) |
| 4473 | `EEID_VERTICAL_MODE` | [相黏垂直模式命令](../../cmd/edit/vertical_mode) |
| 4512 | `EEID_SPELL_TOGGLE` | [拼字檢查命令](../../cmd/edit/spell_toggle) |
| 4513 | `EEID_SPELL_QUOTE` | [對已引用的行進行拼字檢查命令](../../cmd/edit/spell_quote) |
| 4514 | `EEID_SPELL_SINGLE_QUOTES` | [對單引號內的字串進行拼字檢查命令](../../cmd/edit/spell_single_quotes) |
| 4515 | `EEID_SPELL_DOUBLE_QUOTES` | [對雙引號內的字串進行拼字檢查命令](../../cmd/edit/spell_double_quotes) |
| 4516 | `EEID_SPELL_COMMENTS` | [對註解進行拼字檢查命令](../../cmd/edit/spell_comments) |
| 4517 | `EEID_SPELL_SCRIPT` | [對指令碼進行拼字檢查命令](../../cmd/edit/spell_script) |
| 4518 | `EEID_SPELL_TAGS` | [對標籤進行拼字檢查命令](../../cmd/edit/spell_tags) |
| 4519 | `EEID_SPELL_HILITE` | [對醒目提示的文字進行拼字檢查命令](../../cmd/edit/spell_hilite) |
| 4520 | `EEID_SPELL_HYPERLINK` | [對超連結進行拼字檢查命令](../../cmd/edit/spell_hyperlink) |
| 4521 | `EEID_SPELL_REST` | [對未指定文字進行拼字檢查命令](../../cmd/edit/spell_rest) |
| 4522 | `EEID_SPELL_ALL` | [對整個文件進行拼字檢查命令](../../cmd/edit/spell_all) |
| 4554 | `EEID_SPELL_NEXT` | [下一個拼字錯誤命令](../../cmd/edit/spell_next) |
| 4555 | `EEID_SPELL_PREV` | [上一個拼字錯誤命令](../../cmd/edit/spell_prev) |
| 4560 | `EEID_ADD_TO_MARKERS` | [新增至標記命令](../../cmd/edit/add_to_markers) |
| 4591 | `EEID_ADD_REMOVE_MARKER` | [新增或刪除標記命令](../../cmd/edit/add_remove_markers) |
| 4597 | `EEID_CARET_BACK` | [後退命令](../../cmd/edit/caret_back) |
| 4598 | `EEID_CARET_FORWARD` | [前進命令](../../cmd/edit/caret_forward) |
| 4601 | `EEID_NEXT_TAG` | [尋找對應的標籤命令](../../cmd/edit/next_tag) |
| 4602 | `EEID_SHIFT_NEXT_TAG` | [延伸選取到對應的標籤命令](../../cmd/edit/shift_next_tag) |
| 8768–8799 | `EEID_SPELL_SUGGEST ... + 31` | [拼字建議命令](../../cmd/edit/spell_suggest) |
| 8832 | `EEID_OUTLINE_LEVEL_2` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8833 | `EEID_OUTLINE_LEVEL_3` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8834 | `EEID_OUTLINE_LEVEL_4` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8835 | `EEID_OUTLINE_LEVEL_5` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8836 | `EEID_OUTLINE_LEVEL_6` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8837 | `EEID_OUTLINE_LEVEL_7` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8838 | `EEID_OUTLINE_LEVEL_8` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8839 | `EEID_OUTLINE_LEVEL_9` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8840 | `EEID_OUTLINE_LEVEL_10` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8841 | `EEID_OUTLINE_LEVEL_11` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8842 | `EEID_OUTLINE_LEVEL_12` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8843 | `EEID_OUTLINE_LEVEL_13` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8844 | `EEID_OUTLINE_LEVEL_14` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8845 | `EEID_OUTLINE_LEVEL_15` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 8846 | `EEID_OUTLINE_LEVEL_16` | [級別 2-16 命令](../../cmd/edit/outline_level) |
| 22016–22271 | `EEID_SELECT_DICTIONARY ... + 255` | [字典命令](../../cmd/edit/spell_dictionary) |
| 22848–22911 | `EEID_UNDO_RECENT ... + 63` | [復原最近 (多個條目) 命令](../../cmd/edit/undo_recent) |
| 22912–22975 | `EEID_REDO_RECENT ... + 63` | [重做最近 (多個條目) 命令](../../cmd/edit/redo_recent) |
| 23255 | `EEID_MARKDOWN_VIEW` | [Markdown 設計檢視命令](../../cmd/edit/markdown_view) |
| 23256 | `EEID_MARKDOWN_PARAGRAPH` | [段落命令](../../cmd/edit/markdown_paragraph) |
| 23257 | `EEID_MARKDOWN_HEADING1` | [一級標題命令](../../cmd/edit/markdown_heading1) |
| 23258 | `EEID_MARKDOWN_HEADING2` | [二級標題命令](../../cmd/edit/markdown_heading2) |
| 23259 | `EEID_MARKDOWN_HEADING3` | [三級標題命令](../../cmd/edit/markdown_heading3) |
| 23260 | `EEID_MARKDOWN_HEADING4` | [四級標題命令](../../cmd/edit/markdown_heading4) |
| 23261 | `EEID_MARKDOWN_HEADING5` | [五級標題命令](../../cmd/edit/markdown_heading5) |
| 23262 | `EEID_MARKDOWN_HEADING6` | [六級標題命令](../../cmd/edit/markdown_heading6) |
| 23263 | `EEID_MARKDOWN_BLOCKQUOTE` | [區塊引用命令](../../cmd/edit/markdown_blockquote) |
| 23264 | `EEID_MARKDOWN_CODEBLOCK` | [程式碼區塊命令](../../cmd/edit/markdown_codeblock) |
| 23265 | `EEID_MARKDOWN_NUMBERING` | [編號命令](../../cmd/edit/markdown_numbering) |
| 23266 | `EEID_MARKDOWN_BULLETS` | [項目符號命令](../../cmd/edit/markdown_bullets) |
| 23267 | `EEID_MARKDOWN_HR` | [水平線命令](../../cmd/edit/markdown_hr) |
| 23268 | `EEID_MARKDOWN_LINE_BREAK` | [分行符號命令](../../cmd/edit/markdown_line_break) |
| 23269 | `EEID_MARKDOWN_BOLD` | [粗體命令](../../cmd/edit/markdown_bold) |
| 23270 | `EEID_MARKDOWN_ITALIC` | [斜體命令](../../cmd/edit/markdown_italic) |
| 23271 | `EEID_MARKDOWN_HYPERLINK` | [超連結命令](../../cmd/edit/markdown_hyperlink) |
| 23272 | `EEID_MARKDOWN_REMOVE_HYPERLINKS` | [移除超連結命令](../../cmd/edit/markdown_remove_hyperlinks) |
| 23273 | `EEID_MARKDOWN_TABLE` | [表格命令](../../cmd/edit/markdown_table) |
| 23275 | `EEID_MARKDOWN_PREVIEW` | [Markdown/HTML 預覽命令](../../cmd/edit/markdown_preview) |
| 23276 | `EEID_MARKDOWN_CLEAR` | [清除所有格式命令](../../cmd/edit/markdown_clear) |
| 23277 | `EEID_MARKDOWN_IMAGE` | [圖片命令](../../cmd/edit/markdown_image) |
| 23278 | `EEID_MARKDOWN_CODE` | [程式碼命令](../../cmd/edit/markdown_code) |
| 23289 | `EEID_FAST_VIEW` | [快速檢視命令](../../cmd/edit/fast_view) |

## 插入類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3861 | `EEID_INSERT_MACRON` | [插入長音符號命令](../../cmd/insert/insert_macron) |
| 3878 | `EEID_INSERT_TAB` | [插入 Tab 鍵命令](../../cmd/insert/insert_tab) |
| 3992 | `EEID_AUTO_FILL` | [自動填滿/自動重複命令](../../cmd/insert/auto_fill) |
| 4108 | `EEID_FILE_INSERT` | [插入命令](../../cmd/insert/file_insert) |
| 4137 | `EEID_INSERT_DATE` | [時間和日期命令](../../cmd/insert/insert_date) |
| 4138 | `EEID_INSERT_DATE_TIME` | [日期和時間命令](../../cmd/insert/insert_date_time) |
| 4142 | `EEID_INSERT` | [插入/覆寫命令](../../cmd/insert/insert) |
| 4145 | `EEID_INSERT_CR` | [插入 CR 命令](../../cmd/insert/insert_cr) |
| 4146 | `EEID_INSERT_LF` | [插入 LF 命令](../../cmd/insert/insert_lf) |
| 4195 | `EEID_LINE_OPEN_ABOVE` | [在上方插入一行命令](../../cmd/insert/line_open_above) |
| 4196 | `EEID_LINE_OPEN_BELOW` | [在下方插入一行命令](../../cmd/insert/line_open_below) |
| 4197 | `EEID_INSERT_CONTROL` | [插入特殊字元命令](../../cmd/insert/insert_control) |
| 4274 | `EEID_INSERT_CR_LF` | [插入 CR 和 LF 命令](../../cmd/insert/insert_cr_lf) |
| 4303 | `EEID_INSERT_GRAVE` | [插入抑音符號命令](../../cmd/insert/insert_grave) |
| 4304 | `EEID_INSERT_ACUTE` | [插入尖音符號命令](../../cmd/insert/insert_acute) |
| 4305 | `EEID_INSERT_CIRCUMFLEX` | [插入揚抑符號命令](../../cmd/insert/insert_circumflex) |
| 4306 | `EEID_INSERT_TILDE` | [插入波狀符號命令](../../cmd/insert/insert_tilde) |
| 4307 | `EEID_INSERT_DIAERESIS` | [插入分音符號命令](../../cmd/insert/insert_diaeresis) |
| 4308 | `EEID_INSERT_RING_ABOVE` | [插入圓環重音符號命令](../../cmd/insert/insert_ring_above) |
| 4309 | `EEID_INSERT_LIGATURE` | [插入連字符號命令](../../cmd/insert/insert_ligature) |
| 4310 | `EEID_INSERT_CEDILLA` | [插入下加符號命令](../../cmd/insert/insert_cedilla) |
| 4311 | `EEID_INSERT_STROKE` | [插入畫線符號命令](../../cmd/insert/insert_stroke) |
| 4312 | `EEID_INSERT_INVERTED_QUESTION` | [插入倒轉的問號命令](../../cmd/insert/insert_inverted_question) |
| 4313 | `EEID_INSERT_INVERTED_EXCLAMATION` | [插入倒轉的驚嘆號命令](../../cmd/insert/insert_inverted_exclamation) |
| 4314 | `EEID_INSERT_COPYRIGHT` | [插入版權符號命令](../../cmd/insert/insert_copyright) |
| 4315 | `EEID_INSERT_REGISTERED` | [插入註冊符號命令](../../cmd/insert/insert_registered) |
| 4316 | `EEID_INSERT_TRADEMARK` | [插入商標符號命令](../../cmd/insert/insert_trademark) |
| 4317 | `EEID_INSERT_EURO` | [插入歐元符號命令](../../cmd/insert/insert_euro) |
| 4328 | `EEID_DUPLICATE_LINE` | [重複行命令](../../cmd/insert/duplicate_line) |
| 4369 | `EEID_INSERT_CARON` | [插入抑揚符號命令](../../cmd/insert/insert_caron) |
| 4558 | `EEID_NUMBERING` | [編號命令](../../cmd/insert/numbering) |
| 4864–4927 | `EEID_FILE_MRU_INSERT1 ... + 63` | [插入最近使用的檔案清單命令](../../cmd/insert/file_mru_insert1) |
| 23294 | `EEID_INSERT_EMOJI` | [插入表情符號命令](../../cmd/insert/insert_emoji) |
| 30208–31231 | `EEID_INSERT_SNIPPET1 ... + 1023` | [插入程式碼片段命令](../../cmd/insert/insert_snippet1) |

## 轉換類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3854 | `EEID_DECODE_PERCENT` | [將百分號編碼轉換為 Unicode (目前的編碼)命令](../../cmd/convert/decode_percent) |
| 3855 | `EEID_ENCODE_PERCENT` | [將 Unicode 轉換為百分號編碼 (目前的編碼) 命令](../../cmd/convert/encode_percent) |
| 3856 | `EEID_DECODE_PERCENT_UTF8` | [將百分號編碼轉換為 Unicode (UTF-8)命令](../../cmd/convert/decode_percent_utf8) |
| 3857 | `EEID_ENCODE_PERCENT_UTF8` | [將 Unicode 轉換為百分號編碼 (UTF-8) 命令](../../cmd/convert/encode_percent_utf8) |
| 3939 | `EEID_DECODE_BASE64` | [將 Base64 轉換為純文字 (目前的編碼) 命令](../../cmd/convert/decode_base64) |
| 3940 | `EEID_ENCODE_BASE64` | [將純文字轉換為 Base64 (目前的編碼) 命令](../../cmd/convert/encode_base64) |
| 3941 | `EEID_DECODE_BASE64_UTF8` | [將 Base64 轉換為純文字(UTF-8) 命令](../../cmd/convert/decode_base64_utf8) |
| 3942 | `EEID_ENCODE_BASE64_UTF8` | [將純文字轉換為 Base64 (UTF-8) 命令](../../cmd/convert/encode_base64_utf8) |
| 3943 | `EEID_DECODE_BASE64_BINARY` | [Base64 轉換為二進位檔案命令](../../cmd/convert/decode_base64_binary) |
| 3944 | `EEID_ENCODE_BASE64_BINARY` | [二進位檔案轉換為 Base64](../../cmd/convert/encode_base64_binary) |
| 4015 | `EEID_SEL_TRIM_LEFT` | [刪除開頭空格命令](../../cmd/convert/sel_trim_left) |
| 4016 | `EEID_SEL_TRIM_RIGHT` | [刪除尾端空格命令](../../cmd/convert/sel_trim_right) |
| 4029 | `EEID_REMOVE_EMPTY_LINES` | [刪除空行命令](../../cmd/convert/remove_empty_lines) |
| 4053 | `EEID_UNICODE_NORM_FC` | [Unicode 正規化形式 C (標準組合) 命令](../../cmd/convert/unicode_norm_fc) |
| 4054 | `EEID_UNICODE_NORM_FD` | [Unicode 正規化形式 D (標準分解) 命令](../../cmd/convert/unicode_norm_fd) |
| 4055 | `EEID_UNICODE_NORM_FKC` | [Unicode 正規化形式 KC (相容性組合) 命令](../../cmd/convert/unicode_norm_fkc) |
| 4056 | `EEID_UNICODE_NORM_FKD` | [Unicode 正規化形式 KD (相容性分解) 命令](../../cmd/convert/unicode_norm_fkd) |
| 4062 | `EEID_REMOVE_EMPTY_COLUMNS` | [刪除空欄命令](../../cmd/convert/remove_empty_columns) |
| 4143 | `EEID_INSERT_CR_WRAP` | [插入換行字元命令](../../cmd/convert/insert_cr_wrap) |
| 4144 | `EEID_DELETE_CR_WRAP` | [移除換行字元命令](../../cmd/convert/delete_cr_wrap) |
| 4149 | `EEID_MAKE_UPPER` | [大寫命令](../../cmd/convert/make_upper) |
| 4150 | `EEID_MAKE_LOWER` | [小寫命令](../../cmd/convert/make_lower) |
| 4151 | `EEID_ZEN_TO_HAN` | [半形命令](../../cmd/convert/zen_to_han) |
| 4152 | `EEID_HAN_TO_ZEN` | [全形命令](../../cmd/convert/han_to_zen) |
| 4199 | `EEID_RECONVERT` | [重新轉換命令 {{win}}](../../cmd/convert/reconvert) |
| 4356 | `EEID_TABIFY` | [定位點化命令](../../cmd/convert/tabify) |
| 4357 | `EEID_UNTABIFY` | [非定位點化命令](../../cmd/convert/untabify) |
| 4358 | `EEID_INDENT` | [增加行縮排命令](../../cmd/convert/indent) |
| 4359 | `EEID_UNINDENT` | [減少行縮排命令](../../cmd/convert/unindent) |
| 4371 | `EEID_EDIT_COMMENT` | [註解命令](../../cmd/convert/edit_comment) |
| 4372 | `EEID_EDIT_UNCOMMENT` | [取消註解命令](../../cmd/convert/edit_uncomment) |
| 4378 | `EEID_JOIN_LINES` | [連接行命令](../../cmd/convert/join_lines) |
| 4379 | `EEID_SPLIT_LINES` | [分割行命令](../../cmd/convert/split_lines) |
| 4381 | `EEID_CAPITALIZE` | [首字母大寫命令](../../cmd/convert/capitalize) |
| 4525 | `EEID_ENCODE_HTML_CHAR_REF` | [將 Unicode 轉換為 HTML/XML 字元值參照命令](../../cmd/convert/encode_html_char_ref) |
| 4526 | `EEID_DECODE_HTML_CHAR_REF` | [將 HTML/XML 字元參照轉換為 Unicode 命令](../../cmd/convert/decode_html_char_ref) |
| 4527 | `EEID_ENCODE_UCN` | [將 Unicode 轉換為通用字元名稱命令](../../cmd/convert/encode_ucn) |
| 4528 | `EEID_DECODE_UCN` | [將通用字元名稱轉換為 Unicode 命令](../../cmd/convert/decode_ucn) |
| 4563 | `EEID_ENCODE_HTML_CHAR_ENTITY_REF` | [Unicode 轉成 HTML 字元實體參照命令](../../cmd/convert/encode_html_char_entity_ref) |
| 23244 | `EEID_FORMAT_DOCUMENT` | [格式化文件命令](../../cmd/convert/format_document) |
| 23245 | `EEID_FORMAT_SELECTION` | [格式化選取範圍命令 {{win}}](../../cmd/convert/format_selection) |
| 23280 | `EEID_MARKDOWN_TO_HTML` | [Markdown 轉 HTML 命令](../../cmd/convert/markdown_to_html) |
| 23281 | `EEID_HTML_TO_MARKDOWN` | [HTML 轉 Markdown 命令](../../cmd/convert/html_to_markdown) |
| 23282 | `EEID_MARKDOWN_TO_TEXT` | [Markdown 轉純文字命令](../../cmd/convert/markdown_to_text) |
| 23283 | `EEID_HTML_TO_TEXT` | [HTML 轉純文字命令](../../cmd/convert/html_to_text) |

## 書籤類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3851 | `EEID_BOOKMARK_SELECT` | [選擇目前的文件中書籤標示行命令](../../cmd/bookmarks/bookmark_select) |
| 3852 | `EEID_BOOKMARK_CUT` | [剪下目前的文件中書籤標示行命令](../../cmd/bookmarks/bookmark_cut) |
| 3853 | `EEID_BOOKMARK_COPY` | [複製目前的文件中書籤標示行命令](../../cmd/bookmarks/bookmark_copy) |
| 3999 | `EEID_BOOKMARK_NEXT_AROUND` | [目前文件中的下一個書籤 (循環)命令](../../cmd/bookmarks/bookmark_next_around) |
| 4000 | `EEID_BOOKMARK_PREV_AROUND` | [目前文件中的上一個書籤 (循環)命令](../../cmd/bookmarks/bookmark_prev_around) |
| 4320 | `EEID_BOOKMARK_TOGGLE` | [切換書籤命令](../../cmd/bookmarks/bookmark_toggle) |
| 4321 | `EEID_BOOKMARK_NEXT` | [此群組中的下一個書籤命令](../../cmd/bookmarks/bookmark_next) |
| 4322 | `EEID_BOOKMARK_PREV` | [此群組中的上一個書籤命令](../../cmd/bookmarks/bookmark_prev) |
| 4323 | `EEID_BOOKMARK_CLEAR` | [清除目前文件中的所有書籤命令](../../cmd/bookmarks/bookmark_clear) |
| 4351 | `EEID_BOOKMARK_NEXT_WITHIN` | [目前文件中的下一個書籤命令](../../cmd/bookmarks/bookmark_next_within) |
| 4352 | `EEID_BOOKMARK_PREV_WITHIN` | [目前文件中的上一個書籤命令](../../cmd/bookmarks/bookmark_prev_within) |
| 4353 | `EEID_BOOKMARK_SET` | [設定書籤命令](../../cmd/bookmarks/bookmark_set) |
| 4354 | `EEID_BOOKMARK_RESET` | [重設書籤命令](../../cmd/bookmarks/bookmark_reset) |
| 4588 | `EEID_BOOKMARK_INVERT` | [反轉目前的文件中的書籤命令](../../cmd/bookmarks/bookmark_invert) |
| 4589 | `EEID_BOOKMARK_DELETE` | [刪除目前的文件中的書籤標示行命令](../../cmd/bookmarks/bookmark_delete) |
| 4590 | `EEID_BOOKMARK_EXTRACT` | [擷取目前的文件中的書籤標示行到新檔案中命令](../../cmd/bookmarks/bookmark_extract) |
| 4592 | `EEID_BOOKMARK_GROUP_EXTRACT` | [擷取目前的群組中所有書籤標示行至新檔案命令](../../cmd/bookmarks/bookmark_group_extract) |
| 4594 | `EEID_BOOKMARK_GROUP_CLEAR` | [清除目前的群組中全部的書籤命令](../../cmd/bookmarks/bookmark_group_clear) |
| 4595 | `EEID_BOOKMARK_GROUP_INVERT` | [反轉目前的群組中的書籤命令](../../cmd/bookmarks/bookmark_group_invert) |
| 4596 | `EEID_BOOKMARK_GROUP_DELETE` | [刪除目前的群組中書籤標示行命令](../../cmd/bookmarks/bookmark_group_delete) |
| 23285 | `EEID_BOOKMARK_BAR` | [書籤命令](../../cmd/bookmarks/bookmark_bar) |

## 搜尋類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3904 | `EEID_FILTERBAR_BROWSE_EXP_F` | [瀏覽篩選運算式 (篩選工具列) 命令](../../cmd/search/filterbar_browse_exp_f) |
| 3905 | `EEID_FILTERBAR_REFRESH` | [更新 (篩選工具列) 命令](../../cmd/search/filterbar_refresh) |
| 3906 | `EEID_FILTERBAR_INCREMENTAL` | [漸進式搜尋 (篩選工具列) 命令](../../cmd/search/filterbar_incremental) |
| 3907 | `EEID_FILTERBAR_CASE` | [大小寫須相符 (篩選工具列) 命令](../../cmd/search/filterbar_case) |
| 3908 | `EEID_FILTERBAR_REG_EXP` | [使用規則運算式 (篩選工具列) 命令](../../cmd/search/filterbar_reg_exp) |
| 3909 | `EEID_FILTERBAR_ESCAPE` | [使用逸出序列 (篩選工具列) 命令](../../cmd/search/filterbar_escape) |
| 3910 | `EEID_FILTERBAR_ONLY_WORD` | [全字拼寫須相符 (篩選工具列) 命令](../../cmd/search/filterbar_only_word) |
| 3912 | `EEID_FOCUS_FILTER_BAR` | [將焦點設在篩選工具列命令](../../cmd/search/focus_filter_bar) |
| 3913 | `EEID_CLOSE_FILTER_BAR` | [關閉篩選工具列命令](../../cmd/search/close_filter_bar) |
| 3914 | `EEID_FILTERBAR_ABORT` | [中止 (篩選工具列) 命令](../../cmd/search/filterbar_abort) |
| 3915 | `EEID_FILTERBAR_LIMIT` | [阻止對多行進行修改 (篩選工具列) 命令](../../cmd/search/filterbar_limit) |
| 3916 | `EEID_FILTERBAR_NEGATIVE` | [負向 (篩選工具列) 命令](../../cmd/search/filterbar_negative) |
| 3919 | `EEID_FILTERBAR_ADVANCED` | [進階篩選 (篩選工具列) 命令](../../cmd/search/filterbar_advanced) |
| 3923 | `EEID_FINDBAR_ADVANCED` | [進階 (搜尋工具列) 命令](../../cmd/search/findbar_advanced) |
| 3927 | `EEID_FILTERBAR_BOOKMARK` | [全設為書籤 (篩選工具列) 命令](../../cmd/search/filterbar_bookmark) |
| 3928 | `EEID_FILTERBAR_EXTRACT` | [擷取所有行 (篩選工具列) 命令](../../cmd/search/filterbar_extract) |
| 3953 | `EEID_QL_SYMBOLS` | [搜尋符號指令 {{win}}](../../cmd/search/ql_symbols) |
| 4004 | `EEID_FILTERBAR_BOOKMARKED_ONLY` | [僅書籤行 (篩選工具列) 命令](../../cmd/search/filterbar_bookmarked_only) |
| 4005 | `EEID_FILTERBAR_UNBOOKMARKED_ONLY` | [僅未標示書籤的行 (篩選工具列) 命令](../../cmd/search/filterbar_unbookmarked_only) |
| 4006 | `EEID_FILTERBAR_MATCH_NL` | [符合換行字元 (篩選工具列) 命令](../../cmd/search/filterbar_match_nl) |
| 4007 | `EEID_FILTERBAR_CR_ONLY` | [僅 CR (篩選工具列) 命令](../../cmd/search/filterbar_cr_only) |
| 4008 | `EEID_FILTERBAR_LF_ONLY` | [僅 LF (篩選工具列) 命令](../../cmd/search/filterbar_lf_only) |
| 4009 | `EEID_FILTERBAR_CR_LF` | [CR+LF (篩選工具列) 命令](../../cmd/search/filterbar_cr_lf) |
| 4010 | `EEID_FILTERBAR_NL_OTHERS` | [其他 (篩選工具列) 命令](../../cmd/search/filterbar_nl_others) |
| 4013 | `EEID_FILTERBAR_NUMBER_RANGE` | [使用數字範圍 (篩選工具列) 命令](../../cmd/search/filterbar_number_range) |
| 4014 | `EEID_FINDBAR_NUMBER_RANGE` | [使用數字範圍 (搜尋工具列) 命令](../../cmd/search/findbar_number_range) |
| 4032 | `EEID_FILTERBAR_WHOLE_STRING` | [整個字串需符合 (篩選工具列) 命令](../../cmd/search/filterbar_whole_string) |
| 4041 | `EEID_EXTRACT_FREQUENT` | [擷取常用字串命令](../../cmd/search/extract_frequent) |
| 4049 | `EEID_FIND_LONGEST` | [尋找最長行/儲存格命令](../../cmd/search/find_longest) |
| 4050 | `EEID_FIND_SHORTEST` | [尋找非空最短行/儲存格命令](../../cmd/search/find_shortest) |
| 4064 | `EEID_FIND_EMPTY_OR_SHORTEST` | [尋找最短行/儲存格命令](../../cmd/search/find_empty_or_shortest) |
| 4070 | `EEID_FINDBAR_FIND_DLG` | [<< 尋找 (搜尋工具列) 命令](../../cmd/search/findbar_find_dlg) |
| 4084 | `EEID_FILTERBAR_EXTRACT_MATCHES` | [擷取符合字串 (篩選工具列) 命令](../../cmd/search/filterbar_extract_matches) |
| 4086 | `EEID_FILTERBAR_EXTRACT_OPTIONS` | [擷取選項 (篩選工具列) 命令](../../cmd/search/filterbar_extract_options) |
| 4200 | `EEID_EDIT_FIND` | [尋找命令](../../cmd/search/edit_find) |
| 4201 | `EEID_EDIT_REPLACE` | [取代命令](../../cmd/search/edit_replace) |
| 4202 | `EEID_EDIT_REPEAT` | [尋找下一個命令](../../cmd/search/edit_repeat) |
| 4203 | `EEID_EDIT_REPEAT_BACK` | [尋找上一個命令](../../cmd/search/edit_repeat_back) |
| 4204 | `EEID_FIND_NEXT_WORD` | [尋找下一個字命令](../../cmd/search/find_next_word) |
| 4205 | `EEID_FIND_PREV_WORD` | [尋找上一個字命令](../../cmd/search/find_prev_word) |
| 4206 | `EEID_ERASE_FIND_HILITE` | [取消尋找醒目提示命令](../../cmd/search/erase_find_hilite) |
| 4207 | `EEID_GREP` | [多檔尋找命令](../../cmd/search/grep) |
| 4325 | `EEID_RETRIEVE_FIND_TEXT` | [設定尋找單字命令](../../cmd/search/retrieve_find_text) |
| 4362 | `EEID_REPLACE_IN_FILES` | [多檔取代命令](../../cmd/search/replace_in_files) |
| 4375 | `EEID_FIND_NEXT_UNICODE` | [尋找下一個警告/Unicode 字元命令](../../cmd/search/find_next_unicode) |
| 4376 | `EEID_FIND_PREV_UNICODE` | [尋找上一個警告/Unicode 字元命令](../../cmd/search/find_prev_unicode) |
| 4377 | `EEID_ERASE_UNICODE_HILITE` | [取消 Unicode 醒目提示命令](../../cmd/search/erase_unicode_hilite) |
| 4446 | `EEID_RETRIEVE_REPLACE_TEXT` | [設定取代單字命令](../../cmd/search/retrieve_replace_text) |
| 4447 | `EEID_REPLACE_NEXT` | [取代下一個命令](../../cmd/search/replace_next) |
| 4565 | `EEID_FOCUS_FIND_BAR` | [將焦點設在搜尋工具列命令](../../cmd/search/focus_find_bar) |
| 4567 | `EEID_FINDBAR_BROWSE_EXP_F` | [瀏覽\[搜尋\]運算式 (搜尋工具列) 命令](../../cmd/search/findbar_browse_exp_f) |
| 4568 | `EEID_FINDBAR_BROWSE_EXP_R` | [瀏覽\[取代\]運算式 (搜尋工具列) 命令](../../cmd/search/findbar_browse_exp_r) |
| 4569 | `EEID_FINDBAR_FIND_PREV` | [尋找上一個 (搜尋工具列) 命令](../../cmd/search/findbar_find_prev) |
| 4570 | `EEID_FINDBAR_FIND_NEXT` | [尋找下一個 (搜尋工具列) 命令](../../cmd/search/findbar_find_next) |
| 4571 | `EEID_FINDBAR_INCREMENTAL` | [漸進式搜尋 (搜尋工具列) 命令](../../cmd/search/findbar_incremental) |
| 4572 | `EEID_FINDBAR_OPEN_DOC` | [搜尋群組中所有開啟的文件 (搜尋工具列) 命令](../../cmd/search/findbar_open_doc) |
| 4573 | `EEID_FINDBAR_CASE` | [大小寫須相符 (搜尋工具列) 命令](../../cmd/search/findbar_case) |
| 4574 | `EEID_FINDBAR_REG_EXP` | [使用規則運算式 (搜尋工具列) 命令](../../cmd/search/findbar_reg_exp) |
| 4575 | `EEID_FINDBAR_ESCAPE` | [使用逸出序列 (搜尋工具列) 命令](../../cmd/search/findbar_escape) |
| 4576 | `EEID_FINDBAR_ONLY_WORD` | [全字拼寫須相符 (搜尋工具列) 命令](../../cmd/search/findbar_only_word) |
| 4577 | `EEID_FINDBAR_AROUND` | [循環 (搜尋工具列) 命令](../../cmd/search/findbar_around) |
| 4578 | `EEID_FINDBAR_COUNT` | [顯示符合的個數 (搜尋工具列) 命令](../../cmd/search/findbar_count) |
| 4579 | `EEID_FINDBAR_REPLACE_DLG` | [取代 >\> (搜尋工具列) 命令](../../cmd/search/findbar_replace_dlg) |
| 4580 | `EEID_FINDBAR_SEL_ONLY` | [僅限於選擇的範圍內 (搜尋工具列) 命令](../../cmd/search/findbar_sel_only) |
| 4581 | `EEID_FINDBAR_REPLACE_NEXT` | [取代下一個 (搜尋工具列) 命令](../../cmd/search/findbar_replace_next) |
| 4582 | `EEID_FINDBAR_REPLACE_ALL` | [取代全部 (搜尋工具列) 命令](../../cmd/search/findbar_replace_all) |
| 4584 | `EEID_CLOSE_FIND_BAR` | [關閉搜尋工具列命令](../../cmd/search/close_find_bar) |
| 4603 | `EEID_SELECT_ALL_OCCURRENCES` | [選取所有符合的結果命令](../../cmd/search/select_all_occurrences) |
| 4604 | `EEID_ADD_NEXT_OCCURRENCE` | [加入下一個符合結果命令](../../cmd/search/add_next_occurrence) |
| 4605 | `EEID_ADD_NEXT2_OCCURRENCE` | [加入下下個符合結果命令](../../cmd/search/add_next2_occurrence) |
| 23235 | `EEID_FILTERBAR_FUZZY` | [模糊比對 (篩選工具列) 命令](../../cmd/search/filterbar_fuzzy) |
| 23236 | `EEID_FINDBAR_FUZZY` | [模糊比對 (搜尋工具列) 命令](../../cmd/search/findbar_fuzzy) |
| 23242 | `EEID_GO_TO_DEFINITION` | [移至定義命令 {{win}}](../../cmd/search/go_to_definition) |

## 檢視類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3862 | `EEID_ADD_REMOVE_GUIDE` | [新增/移除使用者定義的輔助線命令](../../cmd/view/add_remove_guide) |
| 3863 | `EEID_VIEW_USER_DEFINED_GUIDES` | [使用者定義的輔助線命令](../../cmd/view/view_user_defined_guides) |
| 3872 | `EEID_OUTLINE_BAR` | [大綱顯示條命令](../../cmd/view/outline_bar) |
| 3873 | `EEID_OUTLINE_GUIDE` | [大綱導引命令](../../cmd/view/outline_guide) |
| 3874 | `EEID_OUTLINE_BAR_GUIDE` | [切換大綱顯示條和導引命令](../../cmd/view/outline_bar_guide) |
| 3875 | `EEID_OUTLINE_POPUP` | [大綱 (快顯功能表) 命令](../../cmd/view/outline_popup) |
| 3876 | `EEID_RESET_FONT_SIZE` | [重設字型大小命令](../../cmd/view/reset_font_size) |
| 3877 | `EEID_SET_DEFAULT_FONT_SIZE` | [將目前的字型大小設為預設值命令](../../cmd/view/set_default_font_size) |
| 3890 | `EEID_SHOW_SV_BAR` | [CSV 工具列命令](../../cmd/view/show_sv_bar) |
| 3911 | `EEID_SHOW_FILTER_BAR` | [篩選工具列命令](../../cmd/view/show_filter_bar) |
| 3949 | `EEID_TOGGLE_OUTPUT_WRAP` | [按視窗換行 (輸出列) 命令](../../cmd/view/toggle_output_wrap) |
| 3967 | `EEID_SHOW_CELL_BAR` | [儲存格工具列命令](../../cmd/view/show_cell_bar) |
| 3968 | `EEID_CELL_BAR_OPTIONS` | [儲存格工具列選項（快顯）命令](../../cmd/view/cell_bar_options) |
| 3969 | `EEID_CELL_BAR_AUTO_SHOW` | [自動顯示/隱藏儲存格工具列命令](../../cmd/view/auto_show_hide_cell_bar) |
| 3970 | `EEID_CELL_BAR_AUTO_FOCUS` | [自動設定焦點(儲存格工具列)命令](../../cmd/view/auto_set_focus) |
| 3971 | `EEID_CELL_BAR_AUTO_HEIGHT` | [自動調節高度(儲存格工具列)命令](../../cmd/view/auto_adjust_height) |
| 3997 | `EEID_USE_DIRECT_WRITE` | [使用 DirectWrite 命令 {{win}}](../../cmd/view/use_directwrite) |
| 4011 | `EEID_CLEAR_SAVED_MARKERS` | [清除儲存過的行的標記命令](../../cmd/view/clear_saved_markers) |
| 4038 | `EEID_TOGGLE_VALIDATION_BAR` | [語法檢查器命令](../../cmd/view/toggle_validation_bar) |
| 4040 | `EEID_VIEW_ALL_MARKS` | [所有段落標記命令](../../cmd/view/view_all_marks) |
| 4042 | `EEID_MARKER_COUNT_MATCHES` | [計算標記相符項目命令](../../cmd/view/marker_count_matches) |
| 4043 | `EEID_MARKER_CLEAR_COUNT` | [清除標記相符項目計數命令](../../cmd/view/marker_clear_count) |
| 4061 | `EEID_TOGGLE_NOTIFICATIONS` | [通知列命令](../../cmd/view/toggle_notifications) |
| 4068 | `EEID_ALL_BASIC_TOOLBARS` | [切換所有基本工具列命令](../../cmd/view/all_basic_toolbars) |
| 4069 | `EEID_ALL_SPECIAL_TOOLBARS` | [切換所有特殊工具列命令](../../cmd/view/all_special_toolbars) |
| 4072 | `EEID_MAIN_MENU` | [主功能表命令 {{win}}](../../cmd/view/main_menu) |
| 4208 | `EEID_WRAP_NONE` | [不換行命令](../../cmd/view/wrap_none) |
| 4209 | `EEID_WRAP_BY_CHAR` | [按字元換行命令](../../cmd/view/wrap_by_char) |
| 4210 | `EEID_WRAP_BY_WINDOW` | [按視窗換行命令](../../cmd/view/wrap_by_window) |
| 4212 | `EEID_VIEW_STATUS_BAR` | [狀態列命令](../../cmd/view/view_status_bar) |
| 4213 | `EEID_WATCH_CHAR_CODE` | [字元碼值命令](../../cmd/view/watch_char_code) |
| 4218 | `EEID_FONT` | [自訂字型命令](../../cmd/view/font) |
| 4282 | `EEID_FONT_POPUP` | [字型命令](../../cmd/view/font_popup) |
| 4285 | `EEID_SHOW_PLUGINS_BAR` | [外掛工具列命令](../../cmd/view/show_plugins_bar) |
| 4318 | `EEID_WRAP_BY_PAPER` | [按頁面換行命令](../../cmd/view/wrap_by_paper) |
| 4319 | `EEID_SHOW_TOOLS_BAR` | [外部工具列命令](../../cmd/view/show_tools_bar) |
| 4340 | `EEID_SHOW_BAR_TITLE` | [顯示工具列標題命令](../../cmd/view/show_bar_title) |
| 4341 | `EEID_LOCK_TOOLBARS` | [鎖定工具列命令](../../cmd/view/lock_toolbars) |
| 4370 | `EEID_VIEW_MARKS` | [段落標記命令](../../cmd/view/view_marks) |
| 4373 | `EEID_INCREASE_FONT_SIZE` | [放大字型命令](../../cmd/view/increase_font_size) |
| 4374 | `EEID_DECREASE_FONT_SIZE` | [縮小字型命令](../../cmd/view/decrease_font_size) |
| 4398 | `EEID_SORT_FILE_NAME` | [以名稱排列命令](../../cmd/view/sort_file_name) |
| 4399 | `EEID_SORT_TYPE` | [以類型排列命令](../../cmd/view/sort_type) |
| 4400 | `EEID_SORT_MODIFIED` | [依修改時間排列命令](../../cmd/view/sort_modified) |
| 4401 | `EEID_SORT_ZORDER` | [透過啟用順序排列命令](../../cmd/view/sort_zorder) |
| 4402 | `EEID_SORT_ASCENDING` | [遞增順序命令](../../cmd/view/sort_ascending) |
| 4403 | `EEID_SORT_DESCENDING` | [遞減順序命令](../../cmd/view/sort_descending) |
| 4404 | `EEID_AUTO_SORT` | [自動排列命令](../../cmd/view/auto_sort) |
| 4420 | `EEID_VIEW_OUTPUT` | [輸出列命令](../../cmd/view/view_output) |
| 4421 | `EEID_SHOW_MACROS_BAR` | [巨集工具列命令](../../cmd/view/show_macros_bar) |
| 4422 | `EEID_REFRESH_TOOLBARS` | [重新整理工具列命令](../../cmd/view/refresh_toolbars) |
| 4448 | `EEID_VIEW_FUNCTION_BAR` | [功能列命令](../../cmd/view/view_function_bar) |
| 4449 | `EEID_LARGE_FILE_BAR` | [大檔案控制器命令](../../cmd/view/large_file_bar) |
| 4452 | `EEID_OUTPUT_CLEAR` | [清除輸出列命令](../../cmd/view/output_clear) |
| 4453 | `EEID_FULL_SCREEN` | [版面配置 1命令](../../cmd/view/full_screen) |
| 4530 | `EEID_VIEW_LINE_NUMBERS` | [行號命令](../../cmd/view/view_line_numbers) |
| 4531 | `EEID_VIEW_RULER` | [尺規命令](../../cmd/view/view_ruler) |
| 4532 | `EEID_VIEW_RETURN` | [換行字元命令](../../cmd/view/view_return) |
| 4533 | `EEID_VIEW_EOF` | [EOF 指令](../../cmd/view/view_eof) |
| 4534 | `EEID_VIEW_TAB` | [Tab 標記 命令](../../cmd/view/view_tab) |
| 4535 | `EEID_VIEW_SPACE` | [空格命令](../../cmd/view/view_space) |
| 4536 | `EEID_VIEW_WIDE_SPACE` | [全形空格命令](../../cmd/view/view_wide_space) |
| 4537 | `EEID_VIEW_CR_LF_SEPARATE` | [不同段落標記的CR和LF 命令](../../cmd/view/view_cr_lf_separate) |
| 4538 | `EEID_VIEW_CONTROL` | [控制字元命令](../../cmd/view/view_control) |
| 4539 | `EEID_VIEW_INDENT_GUIDES` | [縮排輔助線命令](../../cmd/view/view_indent_guides) |
| 4540 | `EEID_TOGGLE_AUTO_INDENT` | [自動縮排命令](../../cmd/view/toggle_auto_indent) |
| 4541 | `EEID_TOGGLE_SPACES_TAB` | [將 Tab 轉換為空格命令](../../cmd/view/toggle_spaces_tab) |
| 4542 | `EEID_TOGGLE_WRAP_INDENT` | [換行縮排命令](../../cmd/view/toggle_wrap_indent) |
| 4549 | `EEID_TOGGLE_OUTPUT_SHORTCUTS` | [啟用快速鍵 (輸出列) 命令](../../cmd/view/toggle_output_shortcuts) |
| 4550 | `EEID_TAB_COLUMN_POPUP` | [Tab 欄命令](../../cmd/view/tab_column_popup) |
| 4551 | `EEID_INDENT_COLUMN_POPUP` | [縮排欄命令](../../cmd/view/indent_column_popup) |
| 4559 | `EEID_SHOW_FIND_BAR` | [搜尋工具列命令](../../cmd/view/show_find_bar) |
| 4561 | `EEID_SHOW_MARKERS_BAR` | [標記工具列命令](../../cmd/view/show_markers_bar) |
| 4585 | `EEID_MARKER_ENABLE_ALL` | [啟用全部的標記命令](../../cmd/view/marker_enable_all) |
| 4586 | `EEID_MARKER_DISABLE_ALL` | [停用全部的標記命令](../../cmd/view/marker_disable_all) |
| 4587 | `EEID_MARKER_DELETE_ALL` | [刪除全部的標記命令](../../cmd/view/marker_delete_all) |
| 4736–4799 | `EEID_MRU_FONT1 ... + 63` | [字型清單命令](../../cmd/view/mru_font1) |
| 8704 | `EEID_CHARSET_DEFAULT` | [標準字型命令 {{win}}](../../cmd/view/charset_default) |
| 8705 | `EEID_CHARSET_ARABIC` | [阿拉伯文字型命令 {{win}}](../../cmd/view/charset_arabic) |
| 8706 | `EEID_CHARSET_BALTIC` | [波羅的海文字型命令 {{win}}](../../cmd/view/charset_baltic) |
| 8707 | `EEID_CHARSET_CENTRAL_EUROPE` | [中歐文字型命令 {{win}}](../../cmd/view/charset_central_europe) |
| 8708 | `EEID_CHARSET_CHINESE_SIMPLIFIED` | [中文簡體字型命令 {{win}}](../../cmd/view/charset_chinese_simplified) |
| 8709 | `EEID_CHARSET_CHINESE_TRADITIONAL` | [中文繁體字型命令 {{win}}](../../cmd/view/charset_chinese_traditional) |
| 8710 | `EEID_CHARSET_CYRILLIC` | [斯拉夫文字型命令 {{win}}](../../cmd/view/charset_cyrillic) |
| 8711 | `EEID_CHARSET_GREEK` | [希臘文字型命令 {{win}}](../../cmd/view/charset_greek) |
| 8712 | `EEID_CHARSET_HEBREW` | [希伯來文字型命令 {{win}}](../../cmd/view/charset_hebrew) |
| 8713 | `EEID_CHARSET_JAPANESE` | [日文字型命令 {{win}}](../../cmd/view/charset_japanese) |
| 8714 | `EEID_CHARSET_KOREAN` | [韓文字型命令 {{win}}](../../cmd/view/charset_korean) |
| 8715 | `EEID_CHARSET_THAI` | [泰文字型命令 {{win}}](../../cmd/view/charset_thai) |
| 8716 | `EEID_CHARSET_TURKISH` | [土耳其文字型命令 {{win}}](../../cmd/view/charset_turkish) |
| 8717 | `EEID_CHARSET_VIETNAMESE` | [越南文字型命令 {{win}}](../../cmd/view/charset_vietnamese) |
| 8718 | `EEID_CHARSET_WESTERN_EUROPE` | [西歐文字型命令 {{win}}](../../cmd/view/charset_western_europe) |
| 8719 | `EEID_CHARSET_OEM` | [OEM/DOS 字型命令 {{win}}](../../cmd/view/charset_oem) |
| 22592–22607 | `EEID_LAYOUT1 ... + 15` | [版面配置命令](../../cmd/view/layout1) |
| 22976–23231 | `EEID_TOOLBAR1 ... + 255` | [切換工具列命令](../../cmd/view/toolbar1) |
| 23241 | `EEID_TAG_LINKS` | [標籤連結命令](../../cmd/view/tag_links) |
| 23243 | `EEID_VIEW_WEB` | [網頁瀏覽器命令](../../cmd/view/view_web) |
| 23251 | `EEID_SHOW_FAVORITES_BAR` | [我的最愛工具列命令](../../cmd/view/show_favorites_bar) |
| 23274 | `EEID_SHOW_MARKDOWN_BAR` | [Markdown/HTML 工具列命令](../../cmd/view/show_markdown_bar) |
| 23287 | `EEID_SHOW_SNIPPETS_BAR` | [程式碼片段工具列命令](../../cmd/view/show_snippets_bar) |

## CSV 類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3880 | `EEID_HEADING_TOGGLE` | [顯示或隱藏標題（凍結或取消凍結窗格）命令](../../cmd/csv/heading_toggle) |
| 3881 | `EEID_HEADING_SET` | [設定標題（凍結窗格）命令](../../cmd/csv/heading_set) |
| 3882 | `EEID_HEADING_RESET` | [欄標題 0 命令](../../cmd/csv/heading_reset) |
| 3883 | `EEID_CONVERT_TO_FIXED_WIDTH` | [固定欄寬命令](../../cmd/csv/convert_to_fixed_width) |
| 3884 | `EEID_ADD_REMOVE_SEPARATOR` | [新增/移除分隔符號命令](../../cmd/csv/add_remove_separator) |
| 3885 | `EEID_AUTO_ADD_SEPARATORS` | [自動新增分隔符號命令](../../cmd/csv/auto_add_separators) |
| 3886 | `EEID_REMOVE_ALL_SEPARATORS` | [移除所有分隔符號命令](../../cmd/csv/remove_all_separators) |
| 3887 | `EEID_INSERT_COLUMN` | [在左邊插入一欄命令](../../cmd/csv/insert_column) |
| 3888 | `EEID_ADD_COLUMN` | [新增欄命令](../../cmd/csv/add_column) |
| 3891 | `EEID_CSV_CONVERTER` | [CSV 轉換器命令](../../cmd/csv/csv_converter) |
| 3893 | `EEID_SV_SEP_POPUP` | [欄/分隔符號 (快顯功能表) 命令](../../cmd/csv/sv_sep_popup) |
| 3894 | `EEID_HEADING_1` | [欄標題 1 命令](../../cmd/csv/heading_1) |
| 3895 | `EEID_HEADING_2` | [欄標題 2 命令](../../cmd/csv/heading_2) |
| 3896 | `EEID_HEADING_3` | [欄標題 3 命令](../../cmd/csv/heading_3) |
| 3897 | `EEID_HEADING_4` | [欄標題 4 命令](../../cmd/csv/heading_4) |
| 3898 | `EEID_HEADING_POPUP` | [標題 (快顯) 命令](../../cmd/csv/heading_popup) |
| 3899 | `EEID_SV_POPUP` | [CSV 模式 (快顯功能表) 命令](../../cmd/csv/sv_popup) |
| 3900 | `EEID_READ_ONLY_HEADINGS` | [欄標題唯讀命令](../../cmd/csv/read_only_headings) |
| 3901 | `EEID_ADJUST_COLUMN_VISIBLE` | [調整分隔符號位置 (僅可見行) 命令](../../cmd/csv/adjust_column_visible) |
| 3902 | `EEID_REMOVE_UNNECESSARY_QUOTES` | [刪除不需要的引號命令](../../cmd/csv/remove_unnecessary_quotes) |
| 3921 | `EEID_JOIN_CSV` | [合併 CSV 命令](../../cmd/csv/join_csv) |
| 3922 | `EEID_REMOVE_EMBEDDED_NL` | [在 CSV 中刪除內嵌換行字元命令](../../cmd/csv/remove_embedded_nl) |
| 3930 | `EEID_EXTRACT_COLUMNS` | [擷取欄命令](../../cmd/csv/extract_columns) |
| 3931 | `EEID_SELECT_COLUMN_WITH_HEADINGS` | [選取帶標題的 CSV 欄命令](../../cmd/csv/select_column_with_headings) |
| 3959 | `EEID_CSV_CELL_MODE` | [儲存格選取模式命令](../../cmd/csv/csv_cell_mode) |
| 3960 | `EEID_CSV_EDIT_CELL` | [編輯儲存格 (僅限儲存格選取模式) 命令](../../cmd/csv/csv_edit_cell) |
| 3965 | `EEID_INSERT_COLUMN_RIGHT` | [在右邊插入一欄命令](../../cmd/csv/insert_column_right) |
| 3966 | `EEID_ADD_QUOTES` | [加上引號到所有儲存格上命令](../../cmd/csv/add_quotes) |
| 3985 | `EEID_HEADER_TOGGLE` | [欄標題命令](../../cmd/csv/header_toggle) |
| 3986 | `EEID_HEADER_NUM` | [用基底為1的數字字元作為欄標題命令](../../cmd/csv/header_num) |
| 3987 | `EEID_HEADER_ALPHA` | [用字母字元作為欄標題命令](../../cmd/csv/header_alpha) |
| 3988 | `EEID_HEADER_ZERO_BASE` | [用基底為0的數字字元作為欄標題命令](../../cmd/csv/header_zero_base) |
| 3991 | `EEID_FLASH_FILL` | [快速填入 (僅限儲存格選取模式) 命令](../../cmd/csv/flash_fill) |
| 3993 | `EEID_MAKE_COLUMNS_SAME` | [使欄數相同命令](../../cmd/csv/make_columns_same) |
| 3998 | `EEID_DUPLICATE_COLUMN` | [重複欄命令](../../cmd/csv/duplicate_column) |
| 4017 | `EEID_RIGHT_EDGE` | [右邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/right_edge) |
| 4018 | `EEID_LEFT_EDGE` | [左邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/left_edge) |
| 4019 | `EEID_TOP_EDGE` | [上邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/top_edge) |
| 4020 | `EEID_BOTTOM_EDGE` | [下邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/bottom_edge) |
| 4021 | `EEID_SHIFT_RIGHT_EDGE` | [延伸到右邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/shift_right_edge) |
| 4022 | `EEID_SHIFT_LEFT_EDGE` | [延伸到左邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/shift_left_edge) |
| 4023 | `EEID_SHIFT_TOP_EDGE` | [延伸到上邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/shift_top_edge) |
| 4024 | `EEID_SHIFT_BOTTOM_EDGE` | [延伸到下邊緣 (僅限儲存格選取模式) 命令](../../cmd/csv/shift_bottom_edge) |
| 4033 | `EEID_CLEAR_CONTENTS` | [清除內容 (僅限儲存格選取模式) 命令](../../cmd/csv/clear_contents) |
| 4046 | `EEID_MOVE_COLUMN` | [移動/複製欄命令](../../cmd/csv/move_column) |
| 4047 | `EEID_COMBINE_COLUMNS` | [合併欄命令](../../cmd/csv/combine_columns) |
| 4052 | `EEID_RESET_COLUMN_WIDTH` | [重設欄寬命令](../../cmd/csv/reset_column_width) |
| 4057 | `EEID_SPLIT_COLUMN` | [分割欄命令](../../cmd/csv/split_column) |
| 4060 | `EEID_COMBINE_LINES` | [合併行命令](../../cmd/csv/combine_lines) |
| 4067 | `EEID_CSV_HIDE_QUOTES` | [暫時隱藏引號命令](../../cmd/csv/csv_hide_quotes) |
| 4077 | `EEID_CSV_NEXT_CELL` | [下一個儲存格（僅限儲存格選取模式） 命令](../../cmd/csv/csv_next_cell) |
| 4078 | `EEID_CSV_PREV_CELL` | [上一個儲存格（僅限儲存格選取模式） 命令](../../cmd/csv/csv_prev_cell) |
| 4079 | `EEID_CSV_UP` | [上方儲存格（僅限儲存格選取模式） 命令](../../cmd/csv/csv_up) |
| 4080 | `EEID_CSV_DOWN` | [下方儲存格（僅限儲存格選取模式） 命令](../../cmd/csv/csv_down) |
| 4081 | `EEID_PIVOT_TABLE` | [樞紐分析表命令](../../cmd/csv/pivot_table) |
| 4082 | `EEID_TRANSPOSE` | [轉置命令](../../cmd/csv/transpose) |
| 4083 | `EEID_UNPIVOT` | [取消樞紐命令](../../cmd/csv/unpivot) |
| 4087 | `EEID_HIDE_COLUMN` | [隱藏欄命令](../../cmd/csv/hide_column) |
| 4088 | `EEID_UNHIDE_COLUMN` | [取消隱藏欄命令](../../cmd/csv/unhide_column) |
| 4091 | `EEID_ROW_HEADING_RESET` | [列標題 0 命令](../../cmd/csv/row_heading_reset) |
| 4092 | `EEID_ROW_HEADING_1` | [列標題 1 命令](../../cmd/csv/row_heading_1) |
| 4093 | `EEID_ROW_HEADING_2` | [列標題 2 命令](../../cmd/csv/row_heading_2) |
| 4094 | `EEID_ROW_HEADING_3` | [列標題 3 命令](../../cmd/csv/row_heading_3) |
| 4095 | `EEID_ROW_HEADING_4` | [列標題 4 命令](../../cmd/csv/row_heading_4) |
| 4459 | `EEID_MODE_CSV` | [CSV 模式命令](../../cmd/csv/mode_csv) |
| 4460 | `EEID_ADJUST_COLUMN` | [調整分隔符號位置 (整個文件) 命令](../../cmd/csv/adjust_column) |
| 4461 | `EEID_SELECT_COLUMN` | [選取不帶標題的 CSV 欄命令](../../cmd/csv/select_column) |
| 4471 | `EEID_MODE_TSV` | [TSV 模式命令](../../cmd/csv/mode_tsv) |
| 4472 | `EEID_MODE_NORMAL` | [標準模式命令](../../cmd/csv/mode_normal) |
| 4476 | `EEID_MODE_DSV` | [使用者自訂的 DSV 模式命令](../../cmd/csv/mode_dsv) |
| 4489 | `EEID_SELECT_CELL` | [選取儲存格](../../cmd/csv/select_cell) |
| 4490 | `EEID_NEXT_CELL` | [下一個儲存格命令](../../cmd/csv/next_cell) |
| 4491 | `EEID_PREV_CELL` | [上一個儲存格命令](../../cmd/csv/prev_cell) |
| 22528–22591 | `EEID_SV_MODE ... + 63` | [CSV (多個項目) 命令](../../cmd/csv/sv_mode) |
| 22656–22719 | `EEID_CONVERT_TO_SV ... + 63` | [轉換為 CSV (多個項目) 命令](../../cmd/csv/convert_to_sv) |
| 23232 | `EEID_ALIGN_LEFT` | [靠左對齊命令](../../cmd/csv/align_left) |
| 23233 | `EEID_ALIGN_CENTER` | [置中對齊命令](../../cmd/csv/align_center) |
| 23234 | `EEID_ALIGN_RIGHT` | [靠右對齊命令](../../cmd/csv/align_right) |
| 23239 | `EEID_MANAGE_COLUMNS` | [管理欄命令](../../cmd/csv/manage_columns) |

## 排序類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3903 | `EEID_SORT_MULTI` | [進階排序命令](../../cmd/sort/sort_multi) |
| 3917 | `EEID_SORT_LENGTH_A` | [按文字長度從短到長排序命令](../../cmd/sort/sort_length_a) |
| 3918 | `EEID_SORT_LENGTH_D` | [按文字長度從長到短排序命令](../../cmd/sort/sort_length_d) |
| 3920 | `EEID_DELETE_DUPLICATE_ADVANCED` | [刪除/把重複行設為書籤 (進階) 命令](../../cmd/sort/delete_duplicate_advanced) |
| 3945 | `EEID_SORT_WORDS_A` | [按字數從少到多排序命令](../../cmd/sort/sort_words_a) |
| 3946 | `EEID_SORT_WORDS_D` | [按字數從多到少排序命令](../../cmd/sort/sort_words_d) |
| 3972 | `EEID_SORT_DATE_A` | [按日期和時間從舊到新排序命令](../../cmd/sort/sort_date_a) |
| 3973 | `EEID_SORT_DATE_D` | [按日期和時間從新到舊排序命令](../../cmd/sort/sort_date_d) |
| 4001 | `EEID_SORT_OCCURRENCE_A` | [按出現次數遞增排序命令](../../cmd/sort/sort_occurrence_a) |
| 4002 | `EEID_SORT_OCCURRENCE_D` | [按出現次數遞減排序命令](../../cmd/sort/sort_occurrence_d) |
| 4003 | `EEID_SORT_RANDOM` | [隨機排序命令](../../cmd/sort/sort_random) |
| 4034 | `EEID_SORT_IPV4_A` | [IPv4 位址遞增排序命令](../../cmd/sort/sort_ipv4_a) |
| 4035 | `EEID_SORT_IPV4_D` | [IPv4 位址遞減排序命令](../../cmd/sort/sort_ipv4_d) |
| 4036 | `EEID_SORT_IPV6_A` | [IPv6 位址遞增排序命令](../../cmd/sort/sort_ipv6_a) |
| 4037 | `EEID_SORT_IPV6_D` | [IPv6 位址遞減排序命令](../../cmd/sort/sort_ipv6_d) |
| 4039 | `EEID_SORT_REVERSE` | [反向排序命令](../../cmd/sort/sort_reverse) |
| 4477 | `EEID_SORT_TEXT_A` | [A 到 Z 排序命令](../../cmd/sort/sort_text_a) |
| 4478 | `EEID_SORT_TEXT_D` | [Z 到 A 排序命令](../../cmd/sort/sort_text_d) |
| 4479 | `EEID_SORT_NUM_A` | [按數值小到大排序命令](../../cmd/sort/sort_num_a) |
| 4480 | `EEID_SORT_NUM_D` | [按數值大到小排序命令](../../cmd/sort/sort_num_d) |
| 4564 | `EEID_DELETE_DUPLICATE` | [刪除重複行命令](../../cmd/sort/delete_duplicate) |
| 23237 | `EEID_SORT_SEL` | [排序/刪除選取範圍內重複的分割字串命令](../../cmd/sort/sort_sel) |
| 23238 | `EEID_SORT_COLUMNS` | [欄排序命令](../../cmd/sort/sort_columns) |
| 23286 | `EEID_SORT_SIMILARITY` | [按相似度排序命令](../../cmd/sort/sort_similarity) |

## 比較類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3996 | `EEID_COMPARE_GENERATE_REPORT` | [產生報告命令](../../cmd/diff/compare_generate_report) |
| 4048 | `EEID_COMPARE_JUMP_TO_OTHER` | [跳至其他命令](../../cmd/diff/compare_jump_to_other) |
| 4085 | `EEID_SPLIT_VIEW_DIRECT` | [分割檢視命令](../../cmd/diff/split_view_direct) |
| 4089 | `EEID_COMPARE_PREV_CHAR` | [上一個變更的字元命令](../../cmd/diff/compare_prev_char) |
| 4090 | `EEID_COMPARE_NEXT_CHAR` | [下一個變更的字元命令](../../cmd/diff/compare_next_char) |
| 4492 | `EEID_COMPARE_DIRECT` | [比較命令](../../cmd/diff/compare_direct) |
| 4493 | `EEID_COMPARE_OPTIONS` | [按選項進行比較命令](../../cmd/diff/compare_options) |
| 4494 | `EEID_COMPARE_RESCAN` | [重新掃描命令](../../cmd/diff/compare_rescan) |
| 4495 | `EEID_SYNC_SCROLL_DIRECT` | [同步捲動命令](../../cmd/diff/sync_scroll_direct) |
| 4496 | `EEID_SYNC_SCROLL_OPTIONS` | [根據選項進行同步捲動命令](../../cmd/diff/sync_scroll_options) |
| 4497 | `EEID_COMPARE_RESET` | [重設命令](../../cmd/diff/compare_reset) |
| 4498 | `EEID_IGNORE_LEAD_SPACE` | [忽略前置空格命令](../../cmd/diff/ignore_lead_space) |
| 4499 | `EEID_IGNORE_TRAIL_SPACE` | [忽略尾端空格命令](../../cmd/diff/ignore_trail_space) |
| 4500 | `EEID_IGNORE_EMBEDDED_SPACE` | [忽略內嵌空格命令](../../cmd/diff/ignore_embedded_space) |
| 4501 | `EEID_IGNORE_CASES` | [忽略大小寫命令](../../cmd/diff/ignore_cases) |
| 4502 | `EEID_IGNORE_RETURNS` | [忽略換行字元命令](../../cmd/diff/ignore_returns) |
| 4503 | `EEID_IGNORE_COMMENT` | [忽略註解命令](../../cmd/diff/ignore_comment) |
| 4504 | `EEID_IGNORE_ENCODING` | [忽略編碼命令](../../cmd/diff/ignore_encoding) |
| 4505 | `EEID_SYNC_VERT` | [同步垂直捲動命令](../../cmd/diff/sync_vert) |
| 4506 | `EEID_SYNC_HORZ` | [同步水平捲動命令](../../cmd/diff/sync_horz) |
| 4507 | `EEID_SYNC_CARET` | [同步游標位置命令](../../cmd/diff/sync_caret) |
| 4508 | `EEID_COMPARE_SAVE_OPTIONS` | [儲存選項命令](../../cmd/diff/compare_save_options) |
| 4509 | `EEID_COMPARE_PREV` | [上一更改命令](../../cmd/diff/compare_prev) |
| 4510 | `EEID_COMPARE_NEXT` | [下一更改命令](../../cmd/diff/compare_next) |
| 4546 | `EEID_SYNC_RESTORE_POS` | [完成後還原視窗位置命令](../../cmd/diff/sync_restore_pos) |
| 4556 | `EEID_COMPARE_PREV_LINE` | [上一更改行命令](../../cmd/diff/compare_prev_line) |
| 4557 | `EEID_COMPARE_NEXT_LINE` | [下一更改行命令](../../cmd/diff/compare_next_line) |
| 4593 | `EEID_COMPARE_BOOKMARK` | [為有改變的行設定書籤命令](../../cmd/diff/compare_bookmark) |
| 23247 | `EEID_COPY_TO_OTHER` | [複製到另一窗格命令](../../cmd/diff/copy_to_other) |
| 23248 | `EEID_COPY_ALL_TO_OTHER` | [全部複製到另一窗格命令](../../cmd/diff/copy_all_to_other) |

## 巨集類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3954 | `EEID_CUSTOMIZE_MACRO_MY_MACROS` | [自訂巨集 \- 我的巨集 命令](../../cmd/macros/customize_macro_my_macros) |
| 3955 | `EEID_CUSTOMIZE_MACRO_OPTIONS` | [自訂巨集 \- 選項 命令](../../cmd/macros/customize_macro_options) |
| 4066 | `EEID_MACRO_STOP` | [停止巨集命令](../../cmd/macros/macro_stop) |
| 4074 | `EEID_MACRO_RUN_CLIPBOARD` | [執行剪貼簿巨集命令](../../cmd/macros/macro_run_clipboard) |
| 4216 | `EEID_QUICK_MACRO_RECORD` | [開始/停止巨集記錄命令](../../cmd/macros/quick_macro_record) |
| 4217 | `EEID_QUICK_MACRO_RUN` | [執行巨集命令](../../cmd/macros/quick_macro_run) |
| 4346 | `EEID_MACRO_SAVE` | [儲存巨集命令](../../cmd/macros/macro_save) |
| 4347 | `EEID_MACRO_SELECT` | [選擇巨集命令](../../cmd/macros/macro_select) |
| 4348 | `EEID_MACRO_EDIT` | [編輯巨集命令](../../cmd/macros/macro_edit) |
| 4349 | `EEID_MACRO_SELECT_THIS` | [選擇該巨集命令](../../cmd/macros/macro_select_this) |
| 4350 | `EEID_CUSTOMIZE_MACRO` | [自訂巨集命令](../../cmd/macros/customize_macro) |
| 4360 | `EEID_MACRO_HELP` | [巨集參考命令](../../cmd/macros/macro_help) |
| 4361 | `EEID_MACRO_HELP_WORD` | [尋找巨集關鍵字命令](../../cmd/macros/macro_help_word) |
| 4364 | `EEID_MACRO_RUN_OPTIONS` | [使用暫時選項執行巨集命令](../../cmd/macros/macro_run_options) |
| 9216–10239 | `EEID_MACRO1 ... + 1023` | [巨集清單命令](../../cmd/macros/macro1) |

## 工具類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3847 | `EEID_CONFIG_ASSOCIATE` | [關聯組態命令](../../cmd/tools/configuration_associations) |
| 3860 | `EEID_RESET_ALL` | [重設所有設定命令](../../cmd/tools/reset_all_settings) |
| 3948 | `EEID_START_WINDOW` | [啟動視窗命令](../../cmd/tools/start_window) |
| 3951 | `EEID_QL_COMMANDS` | [搜尋命令指令](../../cmd/tools/ql_commands) |
| 3952 | `EEID_QL_OPTIONS` | [搜尋選項指令](../../cmd/tools/ql_options) |
| 4219 | `EEID_CUSTOMIZE` | [目前組態的屬性命令](../../cmd/tools/customize) |
| 4220 | `EEID_CONFIG_POPUP` | [選取組態 (快顯功能表) 命令](../../cmd/tools/config_popup) |
| 4221 | `EEID_CONFIG` | [定義組態命令](../../cmd/tools/config) |
| 4222 | `EEID_COMMON_SETTINGS` | [自訂命令](../../cmd/tools/common_settings) |
| 4223 | `EEID_FILE_ASSOCIATE` | [關聯到 EmEditor命令 {{win}}](../../cmd/tools/file_associate) |
| 4224 | `EEID_CUSTOMIZE_TOOLBAR` | [自訂工具列命令](../../cmd/tools/customize_toolbar) |
| 4238 | `EEID_CUSTOMIZE_PLUG_INS` | [自訂外掛程式命令](../../cmd/tools/customize_plug_ins) |
| 4267 | `EEID_ALL_COMMANDS` | [全部命令命令](../../cmd/tools/all_commands) |
| 4270 | `EEID_ALL_PROP` | [所有組態屬性命令](../../cmd/tools/all_prop) |
| 4273 | `EEID_CUSTOMIZE_TRAY` | [自訂系統匣圖示命令 {{win}}](../../cmd/tools/customize_tray) |
| 4301 | `EEID_CONTEXT_MENU` | [內容功能表命令](../../cmd/tools/context_menu) |
| 4324 | `EEID_CUSTOMIZE_TOOLS` | [自訂工具命令](../../cmd/tools/customize_tools) |
| 4380 | `EEID_IMPORT_EXPORT` | [匯入匯出精靈命令](../../cmd/tools/import_export) |
| 4429 | `EEID_USER_MENU1` | [使用者功能表 (1) 命令](../../cmd/tools/user_menu1) |
| 4430 | `EEID_USER_MENU2` | [使用者功能表 (2) 命令](../../cmd/tools/user_menu2) |
| 4431 | `EEID_USER_MENU3` | [使用者功能表 (3) 命令](../../cmd/tools/user_menu3) |
| 4432 | `EEID_USER_MENU4` | [使用者功能表 (4) 命令](../../cmd/tools/user_menu4) |
| 4433 | `EEID_USER_MENU5` | [使用者功能表 (5) 命令](../../cmd/tools/user_menu5) |
| 4434 | `EEID_USER_MENU6` | [使用者功能表 (6) 命令](../../cmd/tools/user_menu6) |
| 4435 | `EEID_USER_MENU7` | [使用者功能表 (7) 命令](../../cmd/tools/user_menu7) |
| 4436 | `EEID_USER_MENU8` | [使用者功能表 (8) 命令](../../cmd/tools/user_menu8) |
| 4451 | `EEID_TERMINATE_TOOL` | [終止工具作業命令](../../cmd/tools/terminate_tool) |
| 4455 | `EEID_CUSTOMIZE_JUMP_LIST` | [自訂跳躍清單命令 {{win}}](../../cmd/tools/customize_jump_list) |
| 4562 | `EEID_CUSTOMIZE_MARKERS` | [自訂標記命令](../../cmd/tools/customize_markers) |
| 4606 | `EEID_SPLIT_TO_FILES` | [分割檔案命令](../../cmd/tools/split_to_files) |
| 4607 | `EEID_COMBINE_FILES` | [合併檔案命令](../../cmd/tools/combine_files) |
| 4608 | `EEID_SEARCH_ALL_COMMANDS` | [快速啟動命令](../../cmd/tools/search_all_commands) |
| 5120–5375 | `EEID_SELECT_CONFIG ... + 255` | [組態清單命令](../../cmd/tools/select_config) |
| 5632–5887 | `EEID_PLUG_IN1 ... + 255` | [外掛程式清單命令](../../cmd/tools/plug_in1) |
| 8192–8447 | `EEID_TOOL1 ... + 255` | [外部工具清單命令](../../cmd/tools/tool1) |
| 8960 | `EEID_PROPERTY_MARGIN` | [一般屬性命令](../../cmd/tools/property_margin) |
| 8961 | `EEID_PROPERTY_SCROLL` | [捲動屬性命令](../../cmd/tools/property_scroll) |
| 8962 | `EEID_PROPERTY_FILE` | [檔案屬性命令](../../cmd/tools/property_file) |
| 8963 | `EEID_PROPERTY_BACKUP` | [備份屬性命令](../../cmd/tools/property_backup) |
| 8964 | `EEID_PROPERTY_AUTO_SAVE` | [自動儲存屬性命令](../../cmd/tools/property_auto_save) |
| 8966 | `EEID_PROPERTY_KINSOKU` | [換行屬性命令](../../cmd/tools/property_kinsoku) |
| 8967 | `EEID_PROPERTY_FACE` | [不換行屬性命令](../../cmd/tools/property_face) |
| 8968 | `EEID_PROPERTY_HILITE` | [醒目提示 (1) 屬性命令](../../cmd/tools/property_hilite) |
| 8969 | `EEID_PROPERTY_COMMENT` | [醒目提示 (2) 屬性命令](../../cmd/tools/property_comment) |
| 8970 | `EEID_PROPERTY_SHOW` | [顯示屬性命令](../../cmd/tools/property_show) |
| 8971 | `EEID_PROPERTY_MARK` | [段落標記屬性命令](../../cmd/tools/property_mark) |
| 8972 | `EEID_PROPERTY_PRINT` | [列印屬性命令](../../cmd/tools/property_print) |
| 8973 | `EEID_PROPERTY_LINK` | [連結屬性命令](../../cmd/tools/property_link) |
| 8974 | `EEID_PROPERTY_KEYBOARD` | [鍵盤屬性命令](../../cmd/tools/property_keyboard) |
| 8975 | `EEID_PROPERTY_SPELL` | [拼字檢查屬性命令](../../cmd/tools/property_spell) |
| 8976 | `EEID_PROPERTY_OUTLINE` | [大綱屬性命令](../../cmd/tools/property_outline) |
| 8977 | `EEID_PROPERTY_INDENT` | [Tab/縮排屬性命令](../../cmd/tools/property_indent) |
| 8978 | `EEID_PROPERTY_FILE_NEW` | [新增檔案詳細資料屬性命令](../../cmd/tools/property_file_new) |
| 8979 | `EEID_PROPERTY_FILE_SAVE` | [儲存檔案詳細資料屬性命令](../../cmd/tools/property_file_save) |
| 8980 | `EEID_PROPERTY_VALIDATION` | [語法檢查屬性命令](../../cmd/tools/property_validation) |
| 8981 | `EEID_PROPERTY_CHAR_CHECK` | [字元檢查屬性命令](../../cmd/tools/property_char_check) |
| 8982 | `EEID_PROPERTY_LANGUAGE_SERVER` | [語言伺服器屬性命令](../../cmd/tools/property_language_server) |
| 9040 | `EEID_CUSTOMIZE_FILE` | [自訂檔案命令](../../cmd/tools/customize_file) |
| 9041 | `EEID_CUSTOMIZE_SEARCH` | [自訂搜尋命令](../../cmd/tools/customize_search) |
| 9042 | `EEID_CUSTOMIZE_HISTORY` | [自訂記錄命令](../../cmd/tools/customize_history) |
| 9043 | `EEID_CUSTOMIZE_WINDOW` | [自訂視窗命令](../../cmd/tools/customize_window) |
| 9044 | `EEID_CUSTOMIZE_TAB` | [自訂索引標籤命令](../../cmd/tools/customize_tab) |
| 9045 | `EEID_CUSTOMIZE_STATUS` | [自訂狀態命令](../../cmd/tools/customize_status) |
| 9046 | `EEID_CUSTOMIZE_ADVANCED` | [自訂進階命令](../../cmd/tools/customize_advanced) |
| 9047 | `EEID_CUSTOMIZE_LANG` | [自訂語言命令](../../cmd/tools/customize_lang) |
| 9048 | `EEID_CUSTOMIZE_SHORTCUT` | [自訂捷徑命令 {{win}}](../../cmd/tools/customize_shortcut) |
| 9049 | `EEID_CUSTOMIZE_EDIT` | [自訂編輯命令](../../cmd/tools/customize_edit) |
| 9050 | `EEID_CUSTOMIZE_MARKS` | [自訂段落標記命令](../../cmd/tools/customize_marks) |
| 9051 | `EEID_CUSTOMIZE_VIEW` | [自訂檢視命令](../../cmd/tools/customize_view) |
| 9052 | `EEID_CUSTOMIZE_MOUSE` | [自訂滑鼠命令](../../cmd/tools/customize_mouse) |
| 9053 | `EEID_CUSTOMIZE_SORT` | [自訂排序命令](../../cmd/tools/customize_sort) |
| 9054 | `EEID_CUSTOMIZE_OUTLINE` | [自訂大綱命令](../../cmd/tools/customize_outline) |
| 9055 | `EEID_CUSTOMIZE_SV` | [自訂 CSV 格式命令](../../cmd/tools/customize_sv) |
| 9056 | `EEID_CUSTOMIZE_FORMAT` | [自訂格式命令](../../cmd/tools/customize_format) |
| 9057 | `EEID_CUSTOMIZE_ACTIVE_STRING` | [自訂主動字串命令](../../cmd/tools/customize_active_string) |
| 9058 | `EEID_CUSTOMIZE_RENDERING` | [自訂文字呈現命令 {{win}}](../../cmd/tools/customize_rendering) |
| 9059 | `EEID_CUSTOMIZE_WORKSPACE` | [自訂工作區命令](../../cmd/tools/customize_workspace) |
| 9060 | `EEID_CUSTOMIZE_SYNC` | [自訂同步命令](../../cmd/tools/customize_sync) |
| 9061 | `EEID_CUSTOMIZE_OPTIMIZATION` | [自訂最佳化命令](../../cmd/tools/customize_optimization) |
| 9062 | `EEID_CUSTOMIZE_VALIDATION` | [自訂語法檢查命令](../../cmd/tools/customize_validation) |
| 9063 | `EEID_CUSTOMIZE_NOTIFICATIONS` | [自訂通知命令](../../cmd/tools/customize_notifications) |
| 9064 | `EEID_CUSTOMIZE_UPDATE` | [自訂更新命令](../../cmd/tools/customize_update) |
| 9065 | `EEID_CUSTOMIZE_URI_SCHEMES` | [自訂 URI 配置命令](../../cmd/tools/customize_uri_schemes) |
| 9066 | `EEID_CUSTOMIZE_CLIPBOARD` | [自訂剪貼簿命令](../../cmd/tools/customize_clipboard) |
| 9067 | `EEID_CUSTOMIZE_LAYOUTS` | [自訂版面配置命令](../../cmd/tools/customize_layouts) |
| 9068 | `EEID_CUSTOMIZE_CSV_OPTIONS` | [自訂CSV 選項命令](../../cmd/tools/customize_csv_options) |
| 9069 | `EEID_CUSTOMIZE_WEB` | [自訂網頁瀏覽器命令](../../cmd/tools/customize_web) |
| 9070 | `EEID_CUSTOMIZE_HELP` | [自訂說明命令](../../cmd/tools/customize_help) |
| 9072 | `EEID_CUSTOMIZE_FAVORITES` | [自訂我的最愛命令](../../cmd/tools/customize_favorites) |
| 9075 | `EEID_CUSTOMIZE_MARKDOWN` | [自訂 Markdown 命令](../../cmd/tools/customize_markdown) |
| 9076 | `EEID_CUSTOMIZE_PROXY` | [自訂代理伺服器命令 {{win}}](../../cmd/tools/customize_proxy) |
| 9077 | `EEID_CUSTOMIZE_TOOLBAR_OPTIONS` | [自訂工具列選項命令](../../cmd/tools/customize_toolbar_options) |
| 9078 | `EEID_CUSTOMIZE_TOOLBAR_BUTTONS` | [自訂工具列按鈕命令](../../cmd/tools/customize_toolbar_buttons) |
| 9079 | `EEID_CUSTOMIZE_MENUS` | [自訂功能表命令](../../cmd/tools/customize_menus) |
| 9080 | `EEID_CUSTOMIZE_ENCODINGS` | [自訂檔案編碼命令](../../cmd/tools/customize_encodings) |
| 9081 | `EEID_CUSTOMIZE_SNIPPETS` | [自訂程式碼片段命令](../../cmd/tools/customize_snippets) |
| 9082 | `EEID_CUSTOMIZE_FAST_VIEW` | [自訂快速檢視命令](../../cmd/tools/customize_fast_view) |

## 視窗類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3864 | `EEID_SCROLL_TOP` | [捲動至頂部命令](../../cmd/window/scroll-top) |
| 3865 | `EEID_SCROLL_BOTTOM` | [捲動至底部命令](../../cmd/window/scroll-bottom) |
| 3866 | `EEID_SCROLL_PAGE_UP` | [向上翻頁命令](../../cmd/window/scroll-pageup) |
| 3867 | `EEID_SCROLL_PAGE_DOWN` | [向下翻頁命令](../../cmd/window/scroll-pagedown) |
| 3868 | `EEID_SCROLL_PAGE_LEFT` | [向左翻頁命令](../../cmd/window/scroll-pageleft) |
| 3869 | `EEID_SCROLL_PAGE_RIGHT` | [向右翻頁命令](../../cmd/window/scroll-pageright) |
| 3870 | `EEID_SCROLL_LEFT_EDGE` | [捲動至左邊緣命令](../../cmd/window/scroll_left_edge) |
| 3871 | `EEID_SCROLL_RIGHT_EDGE` | [捲動至右邊緣命令](../../cmd/window/scroll_right_edge) |
| 3975 | `EEID_MINIMAP_TOGGLE` | [迷你地圖命令](../../cmd/window/minimap_toggle) |
| 3976 | `EEID_MINIMAP_ZOOM_IN` | [放大迷你地圖命令](../../cmd/window/minimap_zoom_in) |
| 3977 | `EEID_MINIMAP_ZOOM_OUT` | [縮小迷你地圖命令](../../cmd/window/minimap_zoom_out) |
| 3978 | `EEID_MINIMAP_ENTIRE_MAP` | [顯示整個地圖命令](../../cmd/window/minimap_entire_map) |
| 3989 | `EEID_SCROLL_MARKS_TOGGLE` | [顯示/隱藏垂直捲軸上的標記命令](../../cmd/window/scroll_marks_toggle) |
| 4044 | `EEID_MINIMAP_HOVER` | [停留時顯示迷你地圖命令](../../cmd/window/minimap_hover) |
| 4170 | `EEID_SCROLL_UP` | [向上捲動一行命令](../../cmd/window/scroll_up) |
| 4171 | `EEID_SCROLL_DOWN` | [向下捲動一行命令](../../cmd/window/scroll_down) |
| 4214 | `EEID_NEXT_PANE` | [下一窗格命令](../../cmd/window/next_pane) |
| 4215 | `EEID_PREV_PANE` | [上一窗格命令](../../cmd/window/prev_pane) |
| 4239 | `EEID_WINDOW_ALWAYS_TOP` | [最上層顯示命令](../../cmd/window/window_always_top) |
| 4240 | `EEID_WINDOW_SPLIT` | [分割命令](../../cmd/window/window_split) |
| 4241 | `EEID_WINDOW_CASCADE` | [重疊視窗命令](../../cmd/window/window_cascade) |
| 4242 | `EEID_WINDOW_TILE_HORZ` | [水平平鋪視窗命令](../../cmd/window/window_tile_horz) |
| 4243 | `EEID_WINDOW_TILE_VERT` | [垂直平鋪視窗命令](../../cmd/window/window_tile_vert) |
| 4244 | `EEID_WINDOW_MINIMIZE_ALL` | [全部最小化命令](../../cmd/window/window_minimize_all) |
| 4245 | `EEID_NEXT_WINDOW` | [下一個命令](../../cmd/window/next_window) |
| 4246 | `EEID_PREV_WINDOW` | [上一個命令](../../cmd/window/prev_window) |
| 4284 | `EEID_DELETE_PANES` | [移除分割命令](../../cmd/window/window_delete_panes) |
| 4299 | `EEID_WINDOW_SPLIT_HORZ` | [水平分割命令](../../cmd/window/window_split_horz) |
| 4300 | `EEID_WINDOW_SPLIT_VERT` | [垂直分割命令](../../cmd/window/window_split_vert) |
| 4335 | `EEID_WINDOW_SPLIT_HORZ_FIX` | [水平分割並固定位置命令](../../cmd/window/window_split_horz_fix) |
| 4336 | `EEID_WINDOW_SPLIT_VERT_FIX` | [垂直分割並固定位置命令](../../cmd/window/window_split_vert_fix) |
| 4342 | `EEID_WINDOW_COMBINE` | [啟用索引標籤命令](../../cmd/window/window_combine) |
| 4343 | `EEID_WINDOW_ALWAYS_TOP_ON` | [最上層顯示-開啟命令](../../cmd/window/window_always_top_on) |
| 4344 | `EEID_WINDOW_ALWAYS_TOP_OFF` | [最上層顯示-關閉命令](../../cmd/window/window_always_top_off) |
| 4382 | `EEID_WINDOW_MOVE_NEXT` | [移至下一個命令](../../cmd/window/window_move_next) |
| 4383 | `EEID_WINDOW_MOVE_PREV` | [移至上一個命令](../../cmd/window/window_move_prev) |
| 4385 | `EEID_WINDOW_SPLIT_HORZ_TOGGLE` | [切換水平分割命令](../../cmd/window/window_split_horz_toggle) |
| 4386 | `EEID_WINDOW_SPLIT_VERT_TOGGLE` | [切換垂直分割命令](../../cmd/window/window_split_vert_toggle) |
| 4387 | `EEID_GROUP_CLOSE_ALL` | [關閉目前的群組命令](../../cmd/window/group_close_all) |
| 4388 | `EEID_GROUP_CLOSE_OTHERS` | [關閉目前的群組中的所有其他文件命令](../../cmd/window/group_close_others) |
| 4389 | `EEID_GROUP_CLOSE_LEFT` | [關閉目前的群組中所有左側的文件命令](../../cmd/window/group_close_left) |
| 4390 | `EEID_GROUP_CLOSE_RIGHT` | [關閉目前的群組中所有右側的文件命令](../../cmd/window/group_close_right) |
| 4391 | `EEID_NEW_GROUP` | [新增群組命令](../../cmd/window/new_group) |
| 4392 | `EEID_NEW_GROUP_MINIMIZE` | [新增群組並最小化命令](../../cmd/window/new_group_minimize) |
| 4393 | `EEID_NEW_GROUP_CASCADE` | [新增重疊顯示群組命令](../../cmd/window/new_group_cascade) |
| 4394 | `EEID_NEW_GROUP_HORZ` | [新增水平排列群組命令](../../cmd/window/new_group_horz) |
| 4395 | `EEID_NEW_GROUP_VERT` | [新增垂直排列群組命令](../../cmd/window/new_group_vert) |
| 4396 | `EEID_MOVE_PREV_GROUP` | [移至上一組命令](../../cmd/window/move_prev_group) |
| 4397 | `EEID_MOVE_NEXT_GROUP` | [移至下一組命令](../../cmd/window/move_next_group) |
| 4406 | `EEID_RESTORE_POS` | [還原視窗位置命令](../../cmd/window/restore_pos) |
| 4407 | `EEID_WINDOW_COMBINE_ON` | [啟用索引標籤-開命令](../../cmd/window/window_combine_on) |
| 4408 | `EEID_WINDOW_COMBINE_OFF` | [啟用索引標籤-關命令](../../cmd/window/window_combine_off) |
| 4409 | `EEID_ACTIVE_PANE` | [作用中的窗格命令](../../cmd/window/active_pane) |
| 4425 | `EEID_FOCUS_LEFT_BAR` | [左側自訂列命令](../../cmd/window/left_custom_bar) |
| 4426 | `EEID_FOCUS_TOP_BAR` | [頂部自訂列命令](../../cmd/window/top_custom_bar) |
| 4427 | `EEID_FOCUS_RIGHT_BAR` | [右側自訂列命令](../../cmd/window/right_custom_bar) |
| 4428 | `EEID_FOCUS_BOTTOM_BAR` | [底部自訂列命令](../../cmd/window/bottom_custom_bar) |
| 4474 | `EEID_WINDOW_SCROLL_LEFT` | [向左捲動命令](../../cmd/window/scroll_left) |
| 4475 | `EEID_WINDOW_SCROLL_RIGHT` | [向右捲動命令](../../cmd/window/scroll_right) |
| 4523 | `EEID_SYNC_HORZ_SCROLL_SPLIT` | [分割時同步水平捲動命令](../../cmd/window/sync_horz_scroll_split) |
| 4524 | `EEID_SYNC_VERT_SCROLL_SPLIT` | [分割時同步垂直捲動命令](../../cmd/window/sync_vert_scroll_split) |
| 4543 | `EEID_RESTORE_COMBINED_POS` | [還原索引標籤視窗位置命令](../../cmd/window/restore_combined_pos) |
| 4544 | `EEID_NEXT_ZORDER_DOC` | [最近存取的文件命令](../../cmd/window/next_zorder_doc) |
| 4545 | `EEID_PREV_ZORDER_DOC` | [最久未存取的文件命令](../../cmd/window/prev_zorder_doc) |
| 4547 | `EEID_RIGHT_DOC` | [右邊的文件命令](../../cmd/window/right_doc) |
| 4548 | `EEID_LEFT_DOC` | [左邊的文件命令](../../cmd/window/left_doc) |
| 4552 | `EEID_NEXT_PANE_OR_BAR` | [下一窗格或自訂列命令](../../cmd/window/next_pane_or_bar) |
| 4553 | `EEID_PREV_PANE_OR_BAR` | [上一窗格或自訂列命令](../../cmd/window/prev_pane_or_bar) |
| 5376–5631 | `EEID_WINDOW_MENU ... + 255` | [文件清單命令](../../cmd/window/window_menu) |
| 23284 | `EEID_PANE_MENU` | [自訂列選項命令](../../cmd/window/pane_menu) |

## AI 類別（ChatAI 外掛程式）

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 8983 | `EEID_PROPERTY_AI_ASSIST` | [AI 助理屬性命令](../../cmd/ai/property_ai_assist) |
| 9071 | `EEID_CUSTOMIZE_AI` | [自訂 AI 選項命令](../../cmd/ai/customize_ai) |
| 9073 | `EEID_CUSTOMIZE_AI_LIST` | [自訂 AI 提示命令](../../cmd/ai/customize_ai_list) |
| 23252 | `EEID_NEW_PROMPT` | [新提示命令](../../cmd/ai/new_prompt) |
| 23253 | `EEID_SHOW_AI_BAR` | [AI 工具列命令](../../cmd/ai/show_ai_bar) |
| 23254 | `EEID_VIEW_CHAT_AI` | [與 AI 聊天命令](../../cmd/ai/view_chat_ai) |
| 23288 | `EEID_AI_ASSISTED_WRITING` | [AI 協助寫作命令](../../cmd/ai/ai_assisted_writing) |
| 29184–30207 | `EEID_AI_ITEM1 ... + 1023` | [AI 提示命令](../../cmd/ai/ai_item1) |

## 說明類別

| 編號 | 常數 | 命令 |
| ---: | --- | --- |
| 3844 | `EEID_HELP_DOWNGRADE` | [降級命令](../../cmd/help/downgrade) |
| 3845 | `EEID_HELP_UPGRADE` | [升級命令](../../cmd/help/upgrade) |
| 3932 | `EEID_HELP_INTERNET` | [線上說明命令 {{win}}](../../cmd/help/help_internet) |
| 3933 | `EEID_HELP_LOCAL` | [本機說明命令 {{win}}](../../cmd/help/help_local) |
| 4058 | `EEID_SEND_FEEDBACK` | [傳送意見命令](../../cmd/help/send_feedback) |
| 4059 | `EEID_WRITE_REVIEW` | [撰寫評論命令](../../cmd/help/write_review) |
| 4247 | `EEID_HELP_FINDER` | [搜尋說明主題命令](../../cmd/help/help_finder) |
| 4248 | `EEID_HELP_REGIST` | [如何購買命令](../../cmd/help/help_regist) |
| 4249 | `EEID_WEB_HOME` | [前往 EmEditor 首頁命令](../../cmd/help/web_home) |
| 4250 | `EEID_APP_ABOUT` | [關於 EmEditor 命令](../../cmd/help/app_about) |
| 4298 | `EEID_KEYBOARD_MAP` | [鍵盤配置命令](../../cmd/help/keyboard_map) |
| 4481 | `EEID_CHECK_UPDATES` | [檢查更新命令](../../cmd/help/check_updates) |
| 4482 | `EEID_CUSTOMIZE_UPDATE_CHECKER` | [自訂更新檢查程式命令](../../cmd/help/customize_update_checker) |
| 23249 | `EEID_HELP_REGISTRATION_INFO` | [註冊資訊命令](../../cmd/help/registration_info) |
