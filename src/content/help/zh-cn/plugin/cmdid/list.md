# 命令 ID 列表

本页列出所有命令的 ID。要查找命令，请在浏览器中按 CTRL+F。要运行命令，请在插件中使用 [Editor\_ExecCommand](../macro/editor_execcommand)，或在宏中使用 [ExecuteCommandByID](../../macro/editor/editor_executecommandbyid)。

如果一行中有两个编号，则该命令是包含多个项目的列表，例如最近使用的文件。第一个项目加 0，第二个项目加 1，依此类推。

## 文件类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3843 | `EEID_FILE_SAVE_ALL_AS` | [以指定编码全部保存命令](../../cmd/file/file_save_all_as) |
| 3924 | `EEID_WORKSPACE_OPEN` | [打开工作区命令](../../cmd/file/workspace_open) |
| 3925 | `EEID_WORKSPACE_SAVE_AS` | [另存工作区为命令](../../cmd/file/workspace_save_as) |
| 3926 | `EEID_WORKSPACE_SAVE_CURRENT` | [保存工作区命令](../../cmd/file/workspace_save_current) |
| 3934 | `EEID_SAVE_CLOSE_DESKTOP` | [保存并全部关闭 (仅当前桌面) 命令](../../cmd/file/save_close_desktop) |
| 3935 | `EEID_CLOSE_DESKTOP` | [全部关闭 (仅当前桌面) 命令](../../cmd/file/close_desktop) |
| 3936 | `EEID_QUIT_DESKTOP` | [全部关闭不保存 (仅当前桌面) 命令](../../cmd/file/quit_desktop) |
| 3937 | `EEID_SAVE_WORKSPACE_CLOSE_DESKTOP` | [保存工作区与所有文件并全部关闭 (仅当前桌面) 命令](../../cmd/file/save_workspace_close_desktop) |
| 3938 | `EEID_SAVE_WORKSPACE_QUIT_DESKTOP` | [保存工作区并全部关闭 (仅当前桌面) 命令](../../cmd/file/save_workspace_quit_desktop) |
| 4051 | `EEID_ADVANCED_OPEN` | [高级打开命令](../../cmd/file/advanced_open) |
| 4096 | `EEID_FILE_NEW` | [新建文本命令](../../cmd/file/file_new) |
| 4097 | `EEID_FILE_OPEN` | [打开命令](../../cmd/file/file_open) |
| 4098 | `EEID_FILE_CLOSE_OPEN` | [关闭并打开命令](../../cmd/file/file_close_open) |
| 4099 | `EEID_FILE_SAVE` | [保存命令](../../cmd/file/file_save) |
| 4100 | `EEID_FILE_SAVE_AS` | [另存为命令](../../cmd/file/file_save_as) |
| 4101 | `EEID_FILE_SAVE_ALL` | [全部保存命令](../../cmd/file/file_save_all) |
| 4102 | `EEID_FILE_SAVE_ANSI` | [保存为系统默认编码命令](../../cmd/file/file_save_ansi) |
| 4103 | `EEID_FILE_SAVE_JIS` | [保存为日文 JIS 命令](../../cmd/file/file_save_jis) |
| 4104 | `EEID_FILE_SAVE_EUC` | [保存为日文 EUC 命令](../../cmd/file/file_save_euc) |
| 4105 | `EEID_SAVE_AS_CRLF` | [将换行符保存为 CR+LF 命令](../../cmd/file/save_as_crlf) |
| 4106 | `EEID_SAVE_AS_CR` | [将换行符仅保存为 CR 命令](../../cmd/file/save_as_cr) |
| 4107 | `EEID_SAVE_AS_LF` | [将换行符仅保存为 LF 命令](../../cmd/file/save_as_lf) |
| 4109 | `EEID_FILE_RELOAD` | [重新载入为相同编码命令](../../cmd/file/file_reload) |
| 4110 | `EEID_FILE_RELOAD_ANSI` | [重新载入为系统默认编码命令](../../cmd/file/file_reload_ansi) |
| 4111 | `EEID_FILE_RELOAD_JIS` | [重新载入为日文 JIS 命令](../../cmd/file/file_reload_jis) |
| 4112 | `EEID_FILE_RELOAD_EUC` | [重新载入为日文 EUC 命令](../../cmd/file/file_reload_euc) |
| 4114 | `EEID_FILE_PRINT` | [打印命令](../../cmd/file/file_print) |
| 4115 | `EEID_FILE_PRINT_DIRECT` | [立即打印命令](../../cmd/file/file_print_direct) |
| 4116 | `EEID_FILE_SAVE_EXIT` | [保存并关闭命令](../../cmd/file/file_save_exit) |
| 4117 | `EEID_APP_EXIT` | [关闭命令](../../cmd/file/app_exit) |
| 4118 | `EEID_SAVE_EXIT_ALL` | [保存并全部关闭命令](../../cmd/file/save_exit_all) |
| 4119 | `EEID_EXIT_ALL` | [全部关闭命令](../../cmd/file/exit_all) |
| 4120 | `EEID_APP_QUIT` | [直接关闭不保存命令](../../cmd/file/app_quit) |
| 4121 | `EEID_NEW_TRAY_ICON` | [显示托盘图标命令 {{win}}](../../cmd/file/new_tray_icon) |
| 4123 | `EEID_FILE_NEW_PASTE` | [新建并粘贴命令](../../cmd/file/file_new_paste) |
| 4252 | `EEID_FILE_SAVE_RENAME` | [重命名命令](../../cmd/file/file_save_rename) |
| 4254 | `EEID_FILE_SAVE_UNICODE` | [保存为 UTF-16LE 命令](../../cmd/file/file_save_unicode) |
| 4255 | `EEID_FILE_SAVE_UTF8` | [保存为 UTF-8 命令](../../cmd/file/file_save_utf8) |
| 4256 | `EEID_FILE_SAVE_UTF7` | [保存为 UTF-7 命令](../../cmd/file/file_save_utf7) |
| 4257 | `EEID_FILE_RELOAD_UNICODE` | [重新载入为 UTF-16LE 命令](../../cmd/file/file_reload_unicode) |
| 4258 | `EEID_FILE_RELOAD_UTF8` | [重新载入为 UTF-8 命令](../../cmd/file/file_reload_utf8) |
| 4259 | `EEID_FILE_RELOAD_UTF7` | [重新载入为 UTF-7 命令](../../cmd/file/file_reload_utf7) |
| 4260 | `EEID_FILE_SAVE_UNICODE_BIGENDIAN` | [保存为 UTF-16BE 命令](../../cmd/file/file_save_unicode_bigendian) |
| 4261 | `EEID_FILE_RELOAD_UNICODE_BIGENDIAN` | [重新载入为 UTF-16BE 命令](../../cmd/file/file_reload_unicode_bigendian) |
| 4263 | `EEID_FILE_RELOAD_932` | [重新载入为日文 Shift JIS 命令](../../cmd/file/file_reload_932) |
| 4265 | `EEID_FILE_SAVE_932` | [保存为日文 Shift JIS 命令](../../cmd/file/file_save_932) |
| 4271 | `EEID_NEW_PASTE_PREFIX` | [新建并粘贴为引用文本命令](../../cmd/file/file_new_paste_prefix) |
| 4272 | `EEID_NEW_PASTE_PREFIX_RETURN` | [新建文件，粘贴为引用文本并包含换行符命令](../../cmd/file/file_new_paste_prefix_return) |
| 4279 | `EEID_FILE_RELOAD_DETECT_ALL` | [重新载入并检测所有编码命令](../../cmd/file/file_reload_detect_all) |
| 4281 | `EEID_NEW_CONFIG_POPUP` | [新建（弹出菜单）命令](../../cmd/file/new_config_popup) |
| 4283 | `EEID_RELOAD_POPUP` | [重新载入（弹出菜单）命令](../../cmd/file/reload_popup) |
| 4286 | `EEID_PRINT_PREVIEW` | [打印预览命令](../../cmd/file/print_preview) |
| 4326 | `EEID_COPY_FILE_PATH` | [复制文件地址命令](../../cmd/file/copy_file_path) |
| 4327 | `EEID_COPY_FILE_DIR` | [复制文件夹地址命令](../../cmd/file/copy_file_dir) |
| 4329 | `EEID_LOAD_WORKSPACE` | [还原默认工作区命令](../../cmd/file/load_workspace) |
| 4330 | `EEID_SAVE_WORKSPACE` | [保存默认工作区命令](../../cmd/file/save_workspace) |
| 4331 | `EEID_SAVE_WORKSPACE_EXIT_ALL` | [保存工作区与所有文件并全部关闭命令](../../cmd/file/save_workspace_exit_all) |
| 4332 | `EEID_SAVE_WORKSPACE_QUIT_ALL` | [保存工作区并全部关闭命令](../../cmd/file/save_workspace_quit_all) |
| 4363 | `EEID_QUIT_ALL` | [全部关闭不保存命令](../../cmd/file/quit_all) |
| 4384 | `EEID_CLOSE_ALL_OTHERS` | [关闭所有其他窗口命令](../../cmd/file/close_all_others) |
| 4438 | `EEID_FILE_RELOAD_BINARY` | [重新载入为二进制编码(ASCII视图)命令](../../cmd/file/file_reload_binary) |
| 4439 | `EEID_FILE_RELOAD_HEX` | [重新载入为二进制编码(十六进制视图) 命令](../../cmd/file/file_reload_hex) |
| 4440 | `EEID_FILE_SAVE_BINARY` | [保存为二进制(ASCII视图)命令](../../cmd/file/file_save_binary) |
| 4441 | `EEID_FILE_SAVE_HEX` | [保存为二进制(十六进制视图)命令](../../cmd/file/file_save_hex) |
| 4450 | `EEID_ERASE_WORKSPACE` | [清除默认工作区命令](../../cmd/file/erase_workspace) |
| 4483 | `EEID_SAVE_UTF16LE_SIGN` | [保存为带签名的 UTF-16LE 命令](../../cmd/file/save_utf16le_sign) |
| 4484 | `EEID_SAVE_UTF16LE_NOSIGN` | [保存为不带签名的 UTF-16LE 命令](../../cmd/file/save_utf16le_nosign) |
| 4485 | `EEID_SAVE_UTF16BE_SIGN` | [保存为带签名的 UTF-16BE 命令](../../cmd/file/save_utf16be_sign) |
| 4486 | `EEID_SAVE_UTF16BE_NOSIGN` | [保存为不带签名的 UTF-16BE 命令](../../cmd/file/save_utf16be_nosign) |
| 4487 | `EEID_SAVE_UTF8_SIGN` | [保存为带签名的 UTF-8 命令](../../cmd/file/save_utf8_sign) |
| 4488 | `EEID_SAVE_UTF8_NOSIGN` | [保存为不带签名的 UTF-8 命令](../../cmd/file/save_utf8_nosign) |
| 4583 | `EEID_MOST_RECENT_CLOSED_FILE` | [最后关闭的文件命令](../../cmd/file/most_recent_closed_file) |
| 4609–4672 | `EEID_FILE_MRU_FILE1 ... + 63` | [最近使用的文档列表命令](../../cmd/file/file_mru_file1) |
| 4800–4863 | `EEID_RECENT_CLOSED_FILE1 ... + 63` | [最近关闭的文件命令](../../cmd/file/recent_closed_file1) |
| 4992–5055 | `EEID_FILE_MRU_FOLDER1 ... + 63` | [最近使用的文件夹列表命令](../../cmd/file/file_mru_folder1) |
| 6656–6911 | `EEID_FILE_RELOAD_DEFINED ... + 255` | [要重新载入的编码列表命令](../../cmd/file/file_reload_defined) |
| 7168–7423 | `EEID_FILE_NEW_CONFIG ... + 255` | [新建配置列表命令](../../cmd/file/file_new_config) |
| 7680–7935 | `EEID_FILE_SAVE_DEFINED ... + 255` | [要保存的编码列表命令](../../cmd/file/file_save_defined) |
| 22784–22847 | `EEID_WORKSPACE_RECENT_FILE1 ... + 63` | [最近使用的工作区命令](../../cmd/file/workspace_recent_file1) |
| 23246 | `EEID_CLOSE_TAB` | [关闭标签页命令](../../cmd/file/close_tab) |
| 23250 | `EEID_ADD_TO_FAVORITES` | [添加到收藏夹命令](../../cmd/file/add_to_favorites) |
| 23279 | `EEID_FILE_VERIFY` | [验证命令](../../cmd/file/file_verify) |
| 23291 | `EEID_FAST_VIEW_SAVE_DIFF` | [保存差异命令](../../cmd/file/fast_view_save_diff) |
| 23292 | `EEID_FAST_VIEW_LOAD_DIFF` | [载入差异命令](../../cmd/file/fast_view_load_diff) |
| 23293 | `EEID_FAST_VIEW_DISCARD_DIFF` | [放弃差异命令](../../cmd/file/fast_view_discard_diff) |
| 28928 | `EEID_FAVORITE_FILE1` | [要打开的收藏的文件命令](../../cmd/file/favorite_file1) |

## 编辑类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3846 | `EEID_REPEAT_LAST_COMMAND` | [重复上一命令命令](../../cmd/edit/repeat_last_command) |
| 3848 | `EEID_SELECT_BEGIN_LINES` | [选择行首命令](../../cmd/edit/select_begin_lines) |
| 3849 | `EEID_SELECT_END_LINES` | [选择行尾命令](../../cmd/edit/select_end_lines) |
| 3850 | `EEID_SWITCH_START_END_SELECT` | [交换起点和终点命令](../../cmd/edit/switch_start_end_select) |
| 3858 | `EEID_MOVE_LINE_UP` | [向上移动行命令](../../cmd/edit/move_line_up) |
| 3859 | `EEID_MOVE_LINE_DOWN` | [向下移动行命令](../../cmd/edit/move_line_down) |
| 3879 | `EEID_OUTLINE_SYNC_BAR_TO_GUIDE` | [同步大纲栏和大纲导航命令](../../cmd/edit/outline_sync_bar_to_guide) |
| 3889 | `EEID_VERTICAL_SELECTION` | [垂直选择命令](../../cmd/edit/vertical_selection) |
| 3929 | `EEID_FILTER_WORD` | [用所选内容或光标处的单词筛选](../../cmd/edit/filter_word) |
| 3947 | `EEID_CLEAR_VISIT_HISTORY` | [清除访问过的链接记录命令](../../cmd/edit/clear_visit_history) |
| 3961 | `EEID_DELETE_COMPLETE` | [完全删除命令](../../cmd/edit/delete_complete) |
| 3962 | `EEID_DELETE_COLUMN` | [删除列命令](../../cmd/edit/delete_column) |
| 3963 | `EEID_CUT_COLUMN` | [剪切列命令](../../cmd/edit/cut_column) |
| 3964 | `EEID_COPY_COLUMN` | [复制列命令](../../cmd/edit/copy_column) |
| 3974 | `EEID_FILTER_OUT_WORD` | [筛选除外命令](../../cmd/edit/filter_out_word) |
| 3979 | `EEID_AUTO_COPY` | [自动复制命令](../../cmd/edit/auto_copy) |
| 3980 | `EEID_UNDO_ALL` | [全部撤消命令](../../cmd/edit/undo_all) |
| 3981 | `EEID_REDO_ALL` | [全部重做命令](../../cmd/edit/redo_all) |
| 3982 | `EEID_UNDO_HISTORY` | [撤消/重做历史命令](../../cmd/edit/undo_history) |
| 3983 | `EEID_FILTER_COLUMN` | [在列中筛选命令](../../cmd/edit/filter_column) |
| 3990 | `EEID_CSV_VALIDATE` | [语法检查命令](../../cmd/edit/csv_validate) |
| 3994 | `EEID_MOVE_COLUMN_RIGHT` | [右移列命令](../../cmd/edit/move_column_right) |
| 3995 | `EEID_MOVE_COLUMN_LEFT` | [左移列命令](../../cmd/edit/move_column_left) |
| 4012 | `EEID_FILTER_OUT_COLUMN` | [在列中筛选除外命令](../../cmd/edit/filter_out_column) |
| 4025 | `EEID_BOX_EXTEND_RIGHT` | [向右扩展一个字符 (垂直选择模式)命令](../../cmd/edit/box_extend_right) |
| 4026 | `EEID_BOX_EXTEND_LEFT` | [向左扩展一个字符 (垂直选择模式)命令](../../cmd/edit/box_extend_left) |
| 4027 | `EEID_BOX_EXTEND_UP` | [向上扩展一行 (垂直选择模式)命令](../../cmd/edit/box_extend_up) |
| 4028 | `EEID_BOX_EXTEND_DOWN` | [向下扩展一行 (垂直选择模式)命令](../../cmd/edit/box_extend_down) |
| 4030 | `EEID_CANCEL_TOP_SEL` | [取消多选区最上方选取命令](../../cmd/edit/cancel_top_sel) |
| 4031 | `EEID_CANCEL_BOTTOM_SEL` | [取消多选区最下方选取命令](../../cmd/edit/cancel_bottom_sel) |
| 4045 | `EEID_CLIPBOARD_HISTORY` | [显示剪贴板记录命令](../../cmd/edit/clipboard_history) |
| 4063 | `EEID_CLEAR_UNDO_REDO_HISTORY` | [清除所有撤消/重做历史命令](../../cmd/edit/clear_undo_redo_history) |
| 4065 | `EEID_INVERT_SELECTION` | [反向选择命令](../../cmd/edit/invert_selection) |
| 4071 | `EEID_PASTE_HTML` | [粘贴为 HTML 命令](../../cmd/edit/paste_html) |
| 4075 | `EEID_REPEAT_STEPS` | [重复步骤命令](../../cmd/edit/repeat_steps) |
| 4113 | `EEID_READ_ONLY` | [只读命令](../../cmd/edit/read_only) |
| 4124 | `EEID_EDIT_UNDO` | [撤消命令](../../cmd/edit/edit_undo) |
| 4125 | `EEID_EDIT_REDO` | [重做命令](../../cmd/edit/edit_redo) |
| 4126 | `EEID_EDIT_CUT` | [剪切命令](../../cmd/edit/edit_cut) |
| 4127 | `EEID_EDIT_COPY` | [复制命令](../../cmd/edit/edit_copy) |
| 4128 | `EEID_EDIT_COPY_DESELECT` | [复制并取消选择命令](../../cmd/edit/edit_copy_deselect) |
| 4129 | `EEID_EDIT_PASTE` | [粘贴命令](../../cmd/edit/edit_paste) |
| 4130 | `EEID_EDIT_COPY_PREFIX` | [复制引用命令](../../cmd/edit/edit_copy_prefix) |
| 4131 | `EEID_EDIT_COPY_PREFIX_DESELECT` | [复制引用并取消选择命令](../../cmd/edit/edit_copy_prefix_deselect) |
| 4132 | `EEID_PASTE_PREFIX` | [粘贴为引用文本命令](../../cmd/edit/paste_prefix) |
| 4133 | `EEID_PASTE_RETURN` | [粘贴包含换行符命令](../../cmd/edit/paste_return) |
| 4134 | `EEID_PASTE_PREFIX_RETURN` | [粘贴为引用文本并包含换行符命令](../../cmd/edit/paste_prefix_return) |
| 4135 | `EEID_DELETE` | [删除命令](../../cmd/edit/delete) |
| 4136 | `EEID_EDIT_SELECT_ALL` | [全选命令](../../cmd/edit/edit_select_all) |
| 4139 | `EEID_JUMP` | [跳转命令](../../cmd/edit/jump) |
| 4140 | `EEID_EDIT_COPY_LINK` | [复制链接命令](../../cmd/edit/edit_copy_link) |
| 4141 | `EEID_LINK_OPEN` | [打开链接命令](../../cmd/edit/link_open) |
| 4147 | `EEID_TAG_JUMP` | [跳转至标签命令](../../cmd/edit/tag_jump) |
| 4148 | `EEID_CONVERT` | [半角/全角转换命令](../../cmd/edit/convert) |
| 4153 | `EEID_SELECT_CHAR` | [选择字符命令](../../cmd/edit/select_char) |
| 4154 | `EEID_SELECT_LINE` | [选择行命令](../../cmd/edit/select_line) |
| 4155 | `EEID_SELECT_BOX` | [垂直选择命令](../../cmd/edit/select_box) |
| 4156 | `EEID_RIGHT` | [右移一个字符命令](../../cmd/edit/right) |
| 4157 | `EEID_LEFT` | [左移一个字符命令](../../cmd/edit/left) |
| 4158 | `EEID_RIGHT_WORD` | [右移一个单词命令](../../cmd/edit/right_word) |
| 4159 | `EEID_LEFT_WORD` | [左移一个单词命令](../../cmd/edit/left_word) |
| 4160 | `EEID_UP` | [上一行命令](../../cmd/edit/up) |
| 4161 | `EEID_DOWN` | [下一行命令](../../cmd/edit/down) |
| 4162 | `EEID_PAGEUP` | [上一页命令](../../cmd/edit/pageup) |
| 4163 | `EEID_PAGEDOWN` | [下一页命令](../../cmd/edit/pagedown) |
| 4164 | `EEID_HOME` | [移至行首命令](../../cmd/edit/home) |
| 4165 | `EEID_LOGICAL_HOME` | [移至逻辑行行首命令](../../cmd/edit/logical_home) |
| 4166 | `EEID_END` | [移至行末命令](../../cmd/edit/end) |
| 4167 | `EEID_LOGICAL_END` | [移至逻辑行行末命令](../../cmd/edit/logical_end) |
| 4168 | `EEID_TOP` | [文档顶部命令](../../cmd/edit/top) |
| 4169 | `EEID_BOTTOM` | [文档底部命令](../../cmd/edit/bottom) |
| 4172 | `EEID_SHIFT_RIGHT` | [往右扩展一个字符命令](../../cmd/edit/shift_right) |
| 4173 | `EEID_SHIFT_LEFT` | [往左扩展一个字符命令](../../cmd/edit/shift_left) |
| 4174 | `EEID_SHIFT_RIGHT_WORD` | [往右扩展一个单词命令](../../cmd/edit/shift_right_word) |
| 4175 | `EEID_SHIFT_LEFT_WORD` | [往左扩展一个单词命令](../../cmd/edit/shift_left_word) |
| 4176 | `EEID_SHIFT_UP` | [扩展选区到上一行命令](../../cmd/edit/shift_up) |
| 4177 | `EEID_SHIFT_DOWN` | [扩展选区到下一行命令](../../cmd/edit/shift_down) |
| 4178 | `EEID_SHIFT_PAGEUP` | [扩展选区到上一页命令](../../cmd/edit/shift_pageup) |
| 4179 | `EEID_SHIFT_PAGEDOWN` | [扩展选区到下一页命令](../../cmd/edit/shift_pagedown) |
| 4180 | `EEID_SHIFT_HOME` | [扩展选区到行首命令](../../cmd/edit/shift_home) |
| 4181 | `EEID_SHIFT_LOGICAL_HOME` | [扩展选区到逻辑行行首命令](../../cmd/edit/shift_logical_home) |
| 4182 | `EEID_SHIFT_END` | [扩展选区到行末命令](../../cmd/edit/shift_end) |
| 4183 | `EEID_SHIFT_LOGICAL_END` | [扩展选区到逻辑行行末命令](../../cmd/edit/shift_logical_end) |
| 4184 | `EEID_SHIFT_TOP` | [扩展选区到文档顶部命令](../../cmd/edit/shift_top) |
| 4185 | `EEID_SHIFT_BOTTOM` | [扩展选区到文档底部命令](../../cmd/edit/shift_bottom) |
| 4186 | `EEID_BACK` | [删除左侧字符命令](../../cmd/edit/back) |
| 4187 | `EEID_ESCAPE` | [取消命令](../../cmd/edit/escape) |
| 4188 | `EEID_TAB` | [制表符或增加行缩进命令](../../cmd/edit/tab) |
| 4189 | `EEID_SHIFT_TAB` | [左移制表符或减少行缩进命令](../../cmd/edit/shift_tab) |
| 4190 | `EEID_DELETE_LINE` | [删除行命令](../../cmd/edit/delete_line) |
| 4191 | `EEID_DELETE_RIGHT_LINE` | [删除到行末命令](../../cmd/edit/delete_right_line) |
| 4192 | `EEID_EDIT_COPY_LINE` | [复制行命令](../../cmd/edit/edit_copy_line) |
| 4193 | `EEID_EDIT_CUT_LINE` | [剪切行命令](../../cmd/edit/edit_cut_line) |
| 4194 | `EEID_DELETE_WORD` | [删除单词命令](../../cmd/edit/delete_word) |
| 4198 | `EEID_TOGGLE_IME` | [切换输入法命令 {{win}}](../../cmd/edit/toggle_ime) |
| 4251 | `EEID_SELECT_WORD` | [选择单词命令](../../cmd/edit/select_word) |
| 4253 | `EEID_TAB_TO_SPACE` | [将文档中的制表符转换为空格命令](../../cmd/edit/tab_to_space) |
| 4262 | `EEID_EDIT_PASTE_ANSI` | [粘贴为系统默认编码命令](../../cmd/edit/edit_paste_ansi) |
| 4268 | `EEID_NEXT_LOGICAL_LINE` | [下一逻辑行命令](../../cmd/edit/next_logical_line) |
| 4269 | `EEID_PREV_LOGICAL_LINE` | [上一逻辑行命令](../../cmd/edit/prev_logical_line) |
| 4275 | `EEID_DELETE_RIGHT_WORD` | [删除右侧单词命令](../../cmd/edit/delete_right_word) |
| 4276 | `EEID_NEXT_PAREN` | [查找配对的括号命令](../../cmd/edit/next_paren) |
| 4277 | `EEID_SHIFT_NEXT_PAREN` | [扩展选区到匹配的括号命令](../../cmd/edit/shift_next_paren) |
| 4278 | `EEID_TRIM_RIGHT` | [删除行末空格命令](../../cmd/edit/trim_right) |
| 4280 | `EEID_DELETE_LEFT_WORD` | [删除左侧单词命令](../../cmd/edit/delete_left_word) |
| 4292 | `EEID_WINDOW_TOP` | [窗口顶部命令](../../cmd/edit/window_top) |
| 4293 | `EEID_WINDOW_BOTTOM` | [窗口底部命令](../../cmd/edit/window_bottom) |
| 4294 | `EEID_WINDOW_RIGHT` | [移至窗口右端命令](../../cmd/edit/window_right) |
| 4295 | `EEID_WINDOW_LEFT` | [移至窗口左端命令](../../cmd/edit/window_left) |
| 4296 | `EEID_HOME_TEXT` | [移至行首或文本起始位置命令](../../cmd/edit/home_text) |
| 4297 | `EEID_SHIFT_HOME_TEXT` | [扩展选区到行首或文本起始位置命令](../../cmd/edit/shift_home_text) |
| 4302 | `EEID_DELETE_LEFT_LINE` | [删除到行首命令](../../cmd/edit/delete_left_line) |
| 4333 | `EEID_LOGICAL_HOME_TEXT` | [移至逻辑行首或文本起始位置命令](../../cmd/edit/logical_home_text) |
| 4334 | `EEID_SHIFT_LOGICAL_HOME_TEXT` | [扩展选区到逻辑行行首或文本起始位置命令](../../cmd/edit/shift_logical_home_text) |
| 4345 | `EEID_MOVE_LAST_EDIT` | [移动到上次编辑位置命令](../../cmd/edit/move_last_edit) |
| 4355 | `EEID_SPACE_TO_TAB` | [将文档中的空格转换为制表符命令](../../cmd/edit/space_to_tab) |
| 4410 | `EEID_OUTLINE_COLLAPSE_ALL` | [全部折叠命令](../../cmd/edit/outline_collapse_all) |
| 4411 | `EEID_OUTLINE_EXPAND_ALL` | [全部展开命令](../../cmd/edit/outline_expand_all) |
| 4412 | `EEID_OUTLINE_TOGGLE_LINE` | [展开/折叠当前行命令](../../cmd/edit/outline_toggle_line) |
| 4413 | `EEID_OUTLINE_COLLAPSE_LINE` | [折叠行命令](../../cmd/edit/outline_collapse_line) |
| 4414 | `EEID_OUTLINE_EXPAND_LINE` | [展开行命令](../../cmd/edit/outline_expand_line) |
| 4415 | `EEID_OUTLINE_NEXT_NODE` | [下一节点命令](../../cmd/edit/outline_next_node) |
| 4416 | `EEID_OUTLINE_PREV_NODE` | [上一节点命令](../../cmd/edit/outline_prev_node) |
| 4417 | `EEID_SHIFT_NEXT_NODE` | [扩展到下一个节点命令](../../cmd/edit/shift_next_node) |
| 4418 | `EEID_SHIFT_PREV_NODE` | [扩展到上一个节点命令](../../cmd/edit/shift_prev_node) |
| 4419 | `EEID_RESTORE_DELETED` | [还原已删除的字符串命令](../../cmd/edit/restore_deleted) |
| 4437 | `EEID_SELECT_LOGICAL_LINE` | [选择逻辑行命令](../../cmd/edit/select_logical_line) |
| 4442 | `EEID_JUMP_NEXT` | [跳转到下一个命令](../../cmd/edit/jump_next) |
| 4443 | `EEID_JUMP_PREV` | [跳转到上一个命令](../../cmd/edit/jump_prev) |
| 4444 | `EEID_EDIT_CUT_SEL` | [剪切选区命令](../../cmd/edit/edit_cut_sel) |
| 4445 | `EEID_EDIT_COPY_SEL` | [复制选区命令](../../cmd/edit/edit_copy_sel) |
| 4454 | `EEID_PASTE_HISTORY` | [循环剪贴板上的字符串命令](../../cmd/edit/paste_history) |
| 4456 | `EEID_NARROWING_TOGGLE` | [启用/禁用仅编辑选定区域模式命令](../../cmd/edit/narrowing_toggle) |
| 4457 | `EEID_NARROWING_ON` | [启用仅编辑选定区域模式命令](../../cmd/edit/narrowing_on) |
| 4458 | `EEID_NARROWING_OFF` | [禁用仅编辑选定区域模式命令](../../cmd/edit/narrowing_off) |
| 4473 | `EEID_VERTICAL_MODE` | [粘滞垂直模式命令](../../cmd/edit/vertical_mode) |
| 4512 | `EEID_SPELL_TOGGLE` | [进行拼写检查命令](../../cmd/edit/spell_toggle) |
| 4513 | `EEID_SPELL_QUOTE` | [对已引用的行进行拼写检查命令](../../cmd/edit/spell_quote) |
| 4514 | `EEID_SPELL_SINGLE_QUOTES` | [对单引号内的字符串进行拼写检查命令](../../cmd/edit/spell_single_quotes) |
| 4515 | `EEID_SPELL_DOUBLE_QUOTES` | [对双引号内的字符串进行拼写检查命令](../../cmd/edit/spell_double_quotes) |
| 4516 | `EEID_SPELL_COMMENTS` | [对注释进行拼写检查命令](../../cmd/edit/spell_comments) |
| 4517 | `EEID_SPELL_SCRIPT` | [对脚本进行拼写检查命令](../../cmd/edit/spell_script) |
| 4518 | `EEID_SPELL_TAGS` | [对标签进行拼写检查命令](../../cmd/edit/spell_tags) |
| 4519 | `EEID_SPELL_HILITE` | [对高亮文本进行拼写检查命令](../../cmd/edit/spell_hilite) |
| 4520 | `EEID_SPELL_HYPERLINK` | [对超链接进行拼写检查命令](../../cmd/edit/spell_hyperlink) |
| 4521 | `EEID_SPELL_REST` | [对未指定文本进行拼写检查命令](../../cmd/edit/spell_rest) |
| 4522 | `EEID_SPELL_ALL` | [对整个文档进行拼写检查命令](../../cmd/edit/spell_all) |
| 4554 | `EEID_SPELL_NEXT` | [下一拼写错误命令](../../cmd/edit/spell_next) |
| 4555 | `EEID_SPELL_PREV` | [上一拼写错误命令](../../cmd/edit/spell_prev) |
| 4560 | `EEID_ADD_TO_MARKERS` | [添加至标记命令](../../cmd/edit/add_to_markers) |
| 4591 | `EEID_ADD_REMOVE_MARKER` | [添加/删除标记命令](../../cmd/edit/add_remove_markers) |
| 4597 | `EEID_CARET_BACK` | [后退命令](../../cmd/edit/caret_back) |
| 4598 | `EEID_CARET_FORWARD` | [前进命令](../../cmd/edit/caret_forward) |
| 4601 | `EEID_NEXT_TAG` | [查找匹配的标签命令](../../cmd/edit/next_tag) |
| 4602 | `EEID_SHIFT_NEXT_TAG` | [扩展选区至匹配的标签命令](../../cmd/edit/shift_next_tag) |
| 8768–8799 | `EEID_SPELL_SUGGEST ... + 31` | [拼写建议命令](../../cmd/edit/spell_suggest) |
| 8832 | `EEID_OUTLINE_LEVEL_2` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8833 | `EEID_OUTLINE_LEVEL_3` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8834 | `EEID_OUTLINE_LEVEL_4` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8835 | `EEID_OUTLINE_LEVEL_5` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8836 | `EEID_OUTLINE_LEVEL_6` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8837 | `EEID_OUTLINE_LEVEL_7` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8838 | `EEID_OUTLINE_LEVEL_8` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8839 | `EEID_OUTLINE_LEVEL_9` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8840 | `EEID_OUTLINE_LEVEL_10` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8841 | `EEID_OUTLINE_LEVEL_11` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8842 | `EEID_OUTLINE_LEVEL_12` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8843 | `EEID_OUTLINE_LEVEL_13` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8844 | `EEID_OUTLINE_LEVEL_14` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8845 | `EEID_OUTLINE_LEVEL_15` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 8846 | `EEID_OUTLINE_LEVEL_16` | [级别 2-16 命令](../../cmd/edit/outline_level) |
| 22016–22271 | `EEID_SELECT_DICTIONARY ... + 255` | [字典命令](../../cmd/edit/spell_dictionary) |
| 22848–22911 | `EEID_UNDO_RECENT ... + 63` | [撤消最近 (多个条目) 命令](../../cmd/edit/undo_recent) |
| 22912–22975 | `EEID_REDO_RECENT ... + 63` | [重做最近 (多个条目) 命令](../../cmd/edit/redo_recent) |
| 23255 | `EEID_MARKDOWN_VIEW` | [Markdown 设计视图命令](../../cmd/edit/markdown_view) |
| 23256 | `EEID_MARKDOWN_PARAGRAPH` | [段落命令](../../cmd/edit/markdown_paragraph) |
| 23257 | `EEID_MARKDOWN_HEADING1` | [一级标题命令](../../cmd/edit/markdown_heading1) |
| 23258 | `EEID_MARKDOWN_HEADING2` | [二级标题命令](../../cmd/edit/markdown_heading2) |
| 23259 | `EEID_MARKDOWN_HEADING3` | [三级标题命令](../../cmd/edit/markdown_heading3) |
| 23260 | `EEID_MARKDOWN_HEADING4` | [四级标题命令](../../cmd/edit/markdown_heading4) |
| 23261 | `EEID_MARKDOWN_HEADING5` | [五级标题命令](../../cmd/edit/markdown_heading5) |
| 23262 | `EEID_MARKDOWN_HEADING6` | [六级标题命令](../../cmd/edit/markdown_heading6) |
| 23263 | `EEID_MARKDOWN_BLOCKQUOTE` | [块引用命令](../../cmd/edit/markdown_blockquote) |
| 23264 | `EEID_MARKDOWN_CODEBLOCK` | [代码块命令](../../cmd/edit/markdown_codeblock) |
| 23265 | `EEID_MARKDOWN_NUMBERING` | [有序列表命令](../../cmd/edit/markdown_numbering) |
| 23266 | `EEID_MARKDOWN_BULLETS` | [无序列表命令](../../cmd/edit/markdown_bullets) |
| 23267 | `EEID_MARKDOWN_HR` | [水平线命令](../../cmd/edit/markdown_hr) |
| 23268 | `EEID_MARKDOWN_LINE_BREAK` | [换行符命令](../../cmd/edit/markdown_line_break) |
| 23269 | `EEID_MARKDOWN_BOLD` | [粗体命令](../../cmd/edit/markdown_bold) |
| 23270 | `EEID_MARKDOWN_ITALIC` | [斜体命令](../../cmd/edit/markdown_italic) |
| 23271 | `EEID_MARKDOWN_HYPERLINK` | [超链接命令](../../cmd/edit/markdown_hyperlink) |
| 23272 | `EEID_MARKDOWN_REMOVE_HYPERLINKS` | [删除超链接命令](../../cmd/edit/markdown_remove_hyperlinks) |
| 23273 | `EEID_MARKDOWN_TABLE` | [表格命令](../../cmd/edit/markdown_table) |
| 23275 | `EEID_MARKDOWN_PREVIEW` | [Markdown/HTML 预览命令](../../cmd/edit/markdown_preview) |
| 23276 | `EEID_MARKDOWN_CLEAR` | [清除所有格式命令](../../cmd/edit/markdown_clear) |
| 23277 | `EEID_MARKDOWN_IMAGE` | [图像命令](../../cmd/edit/markdown_image) |
| 23278 | `EEID_MARKDOWN_CODE` | [代码命令](../../cmd/edit/markdown_code) |
| 23289 | `EEID_FAST_VIEW` | [快速查看命令](../../cmd/edit/fast_view) |

## 插入类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3861 | `EEID_INSERT_MACRON` | [插入长音符命令](../../cmd/insert/insert_macron) |
| 3878 | `EEID_INSERT_TAB` | [插入 Tab 键命令](../../cmd/insert/insert_tab) |
| 3992 | `EEID_AUTO_FILL` | [自动填充/自动重复命令](../../cmd/insert/auto_fill) |
| 4108 | `EEID_FILE_INSERT` | [插入命令](../../cmd/insert/file_insert) |
| 4137 | `EEID_INSERT_DATE` | [时间和日期命令](../../cmd/insert/insert_date) |
| 4138 | `EEID_INSERT_DATE_TIME` | [日期与时间命令](../../cmd/insert/insert_date_time) |
| 4142 | `EEID_INSERT` | [插入/改写命令](../../cmd/insert/insert) |
| 4145 | `EEID_INSERT_CR` | [插入 CR 命令](../../cmd/insert/insert_cr) |
| 4146 | `EEID_INSERT_LF` | [插入 LF 命令](../../cmd/insert/insert_lf) |
| 4195 | `EEID_LINE_OPEN_ABOVE` | [在上方插入一行命令](../../cmd/insert/line_open_above) |
| 4196 | `EEID_LINE_OPEN_BELOW` | [在下方插入一行命令](../../cmd/insert/line_open_below) |
| 4197 | `EEID_INSERT_CONTROL` | [插入特殊字符命令](../../cmd/insert/insert_control) |
| 4274 | `EEID_INSERT_CR_LF` | [插入CR与LF命令](../../cmd/insert/insert_cr_lf) |
| 4303 | `EEID_INSERT_GRAVE` | [插入抑音符命令](../../cmd/insert/insert_grave) |
| 4304 | `EEID_INSERT_ACUTE` | [插入锐音符命令](../../cmd/insert/insert_acute) |
| 4305 | `EEID_INSERT_CIRCUMFLEX` | [插入扬抑符命令](../../cmd/insert/insert_circumflex) |
| 4306 | `EEID_INSERT_TILDE` | [插入波形符命令](../../cmd/insert/insert_tilde) |
| 4307 | `EEID_INSERT_DIAERESIS` | [插入分音符命令](../../cmd/insert/insert_diaeresis) |
| 4308 | `EEID_INSERT_RING_ABOVE` | [插入上圆圈符命令](../../cmd/insert/insert_ring_above) |
| 4309 | `EEID_INSERT_LIGATURE` | [插入连字命令](../../cmd/insert/insert_ligature) |
| 4310 | `EEID_INSERT_CEDILLA` | [插入下加符命令](../../cmd/insert/insert_cedilla) |
| 4311 | `EEID_INSERT_STROKE` | [插入划线符命令](../../cmd/insert/insert_stroke) |
| 4312 | `EEID_INSERT_INVERTED_QUESTION` | [插入倒转的问号命令](../../cmd/insert/insert_inverted_question) |
| 4313 | `EEID_INSERT_INVERTED_EXCLAMATION` | [插入倒转的感叹号命令](../../cmd/insert/insert_inverted_exclamation) |
| 4314 | `EEID_INSERT_COPYRIGHT` | [插入版权符命令](../../cmd/insert/insert_copyright) |
| 4315 | `EEID_INSERT_REGISTERED` | [插入注册符命令](../../cmd/insert/insert_registered) |
| 4316 | `EEID_INSERT_TRADEMARK` | [插入商标符命令](../../cmd/insert/insert_trademark) |
| 4317 | `EEID_INSERT_EURO` | [插入欧元符命令](../../cmd/insert/insert_euro) |
| 4328 | `EEID_DUPLICATE_LINE` | [重复行命令](../../cmd/insert/duplicate_line) |
| 4369 | `EEID_INSERT_CARON` | [插入抑扬符命令](../../cmd/insert/insert_caron) |
| 4558 | `EEID_NUMBERING` | [编号命令](../../cmd/insert/numbering) |
| 4864–4927 | `EEID_FILE_MRU_INSERT1 ... + 63` | [要插入的最近使用的文件列表命令](../../cmd/insert/file_mru_insert1) |
| 23294 | `EEID_INSERT_EMOJI` | [插入表情符号命令](../../cmd/insert/insert_emoji) |
| 30208–31231 | `EEID_INSERT_SNIPPET1 ... + 1023` | [插入代码片段命令](../../cmd/insert/insert_snippet1) |

## 转换类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3854 | `EEID_DECODE_PERCENT` | [将百分号编码字符转换为 Unicode (当前编码)命令](../../cmd/convert/decode_percent) |
| 3855 | `EEID_ENCODE_PERCENT` | [将 Unicode 转换为百分号编码 (当前编码)命令](../../cmd/convert/encode_percent) |
| 3856 | `EEID_DECODE_PERCENT_UTF8` | [将百分号编码字符转换为 Unicode (UTF-8) 命令](../../cmd/convert/decode_percent_utf8) |
| 3857 | `EEID_ENCODE_PERCENT_UTF8` | [将 Unicode 转换为百分号编码 (UTF-8) 命令](../../cmd/convert/encode_percent_utf8) |
| 3939 | `EEID_DECODE_BASE64` | [将 Base64 转换为纯文本 (当前编码) 命令](../../cmd/convert/decode_base64) |
| 3940 | `EEID_ENCODE_BASE64` | [将纯文本转换为 Base64 (当前编码) 命令](../../cmd/convert/encode_base64) |
| 3941 | `EEID_DECODE_BASE64_UTF8` | [将 Base64 转换为纯文本 (UTF-8) 命令](../../cmd/convert/decode_base64_utf8) |
| 3942 | `EEID_ENCODE_BASE64_UTF8` | [将纯文本转换为 Base64 (UTF-8) 命令](../../cmd/convert/encode_base64_utf8) |
| 3943 | `EEID_DECODE_BASE64_BINARY` | [将 Base64 转换为二进制文件命令](../../cmd/convert/decode_base64_binary) |
| 3944 | `EEID_ENCODE_BASE64_BINARY` | [将二进制文件转换为 Base64 命令](../../cmd/convert/encode_base64_binary) |
| 4015 | `EEID_SEL_TRIM_LEFT` | [删除前导空格命令](../../cmd/convert/sel_trim_left) |
| 4016 | `EEID_SEL_TRIM_RIGHT` | [删除尾随空格命令](../../cmd/convert/sel_trim_right) |
| 4029 | `EEID_REMOVE_EMPTY_LINES` | [删除空行命令](../../cmd/convert/remove_empty_lines) |
| 4053 | `EEID_UNICODE_NORM_FC` | [Unicode 规范化形式 C（规范组合）命令](../../cmd/convert/unicode_norm_fc) |
| 4054 | `EEID_UNICODE_NORM_FD` | [Unicode 规范化形式 D（规范分解）命令](../../cmd/convert/unicode_norm_fd) |
| 4055 | `EEID_UNICODE_NORM_FKC` | [Unicode 规范化形式 KC（兼容组合）命令](../../cmd/convert/unicode_norm_fkc) |
| 4056 | `EEID_UNICODE_NORM_FKD` | [Unicode 规范化形式 KD（兼容分解）命令](../../cmd/convert/unicode_norm_fkd) |
| 4062 | `EEID_REMOVE_EMPTY_COLUMNS` | [删除空列命令](../../cmd/convert/remove_empty_columns) |
| 4143 | `EEID_INSERT_CR_WRAP` | [插入换行符命令](../../cmd/convert/insert_cr_wrap) |
| 4144 | `EEID_DELETE_CR_WRAP` | [移除换行符命令](../../cmd/convert/delete_cr_wrap) |
| 4149 | `EEID_MAKE_UPPER` | [大写命令](../../cmd/convert/make_upper) |
| 4150 | `EEID_MAKE_LOWER` | [小写命令](../../cmd/convert/make_lower) |
| 4151 | `EEID_ZEN_TO_HAN` | [半角命令](../../cmd/convert/zen_to_han) |
| 4152 | `EEID_HAN_TO_ZEN` | [全角命令](../../cmd/convert/han_to_zen) |
| 4199 | `EEID_RECONVERT` | [重新转换命令 {{win}}](../../cmd/convert/reconvert) |
| 4356 | `EEID_TABIFY` | [将空格转换为制表符命令](../../cmd/convert/tabify) |
| 4357 | `EEID_UNTABIFY` | [将制表符转换为空格命令](../../cmd/convert/untabify) |
| 4358 | `EEID_INDENT` | [增加行缩进命令](../../cmd/convert/indent) |
| 4359 | `EEID_UNINDENT` | [减少行缩进命令](../../cmd/convert/unindent) |
| 4371 | `EEID_EDIT_COMMENT` | [注释命令](../../cmd/convert/edit_comment) |
| 4372 | `EEID_EDIT_UNCOMMENT` | [取消注释命令](../../cmd/convert/edit_uncomment) |
| 4378 | `EEID_JOIN_LINES` | [连接行命令](../../cmd/convert/join_lines) |
| 4379 | `EEID_SPLIT_LINES` | [分割行命令](../../cmd/convert/split_lines) |
| 4381 | `EEID_CAPITALIZE` | [首字母大写命令](../../cmd/convert/capitalize) |
| 4525 | `EEID_ENCODE_HTML_CHAR_REF` | [将 Unicode 转换为 HTML/XML 数字字符引用命令](../../cmd/convert/encode_html_char_ref) |
| 4526 | `EEID_DECODE_HTML_CHAR_REF` | [将 HTML/XML 字符引用转换为 Unicode 命令](../../cmd/convert/decode_html_char_ref) |
| 4527 | `EEID_ENCODE_UCN` | [将 Unicode 转换为通用字符名称命令](../../cmd/convert/encode_ucn) |
| 4528 | `EEID_DECODE_UCN` | [将通用字符名称转换为 Unicode 命令](../../cmd/convert/decode_ucn) |
| 4563 | `EEID_ENCODE_HTML_CHAR_ENTITY_REF` | [将 Unicode 转换为 HTML 字符实体引用命令](../../cmd/convert/encode_html_char_entity_ref) |
| 23244 | `EEID_FORMAT_DOCUMENT` | [格式化文档命令](../../cmd/convert/format_document) |
| 23245 | `EEID_FORMAT_SELECTION` | [格式化选区命令 {{win}}](../../cmd/convert/format_selection) |
| 23280 | `EEID_MARKDOWN_TO_HTML` | [Markdown 转 HTML 命令](../../cmd/convert/markdown_to_html) |
| 23281 | `EEID_HTML_TO_MARKDOWN` | [HTML 转 Markdown 命令](../../cmd/convert/html_to_markdown) |
| 23282 | `EEID_MARKDOWN_TO_TEXT` | [Markdown 转纯文本命令](../../cmd/convert/markdown_to_text) |
| 23283 | `EEID_HTML_TO_TEXT` | [HTML 转纯文本命令](../../cmd/convert/html_to_text) |

## 书签类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3851 | `EEID_BOOKMARK_SELECT` | [选择当前文档中书签行命令](../../cmd/bookmarks/bookmark_select) |
| 3852 | `EEID_BOOKMARK_CUT` | [剪切当前文档中书签行命令](../../cmd/bookmarks/bookmark_cut) |
| 3853 | `EEID_BOOKMARK_COPY` | [复制当前文档中书签行命令](../../cmd/bookmarks/bookmark_copy) |
| 3999 | `EEID_BOOKMARK_NEXT_AROUND` | [当前文档中的下一个书签 (循环)命令](../../cmd/bookmarks/bookmark_next_around) |
| 4000 | `EEID_BOOKMARK_PREV_AROUND` | [当前文档中的上一个书签 (循环)命令](../../cmd/bookmarks/bookmark_prev_around) |
| 4320 | `EEID_BOOKMARK_TOGGLE` | [设置或清除书签命令](../../cmd/bookmarks/bookmark_toggle) |
| 4321 | `EEID_BOOKMARK_NEXT` | [转到本组文档的下一个书签命令](../../cmd/bookmarks/bookmark_next) |
| 4322 | `EEID_BOOKMARK_PREV` | [转到本组文档的上一个书签命令](../../cmd/bookmarks/bookmark_prev) |
| 4323 | `EEID_BOOKMARK_CLEAR` | [清除当前文档中的所有书签命令](../../cmd/bookmarks/bookmark_clear) |
| 4351 | `EEID_BOOKMARK_NEXT_WITHIN` | [转到当前文档中的下一个书签命令](../../cmd/bookmarks/bookmark_next_within) |
| 4352 | `EEID_BOOKMARK_PREV_WITHIN` | [转到当前文档中的上一个书签命令](../../cmd/bookmarks/bookmark_prev_within) |
| 4353 | `EEID_BOOKMARK_SET` | [设置书签命令](../../cmd/bookmarks/bookmark_set) |
| 4354 | `EEID_BOOKMARK_RESET` | [清除书签命令](../../cmd/bookmarks/bookmark_reset) |
| 4588 | `EEID_BOOKMARK_INVERT` | [反转当前文档中的书签命令](../../cmd/bookmarks/bookmark_invert) |
| 4589 | `EEID_BOOKMARK_DELETE` | [删除当前文档中书签行命令](../../cmd/bookmarks/bookmark_delete) |
| 4590 | `EEID_BOOKMARK_EXTRACT` | [提取当前文档中书签行至新文件命令](../../cmd/bookmarks/bookmark_extract) |
| 4592 | `EEID_BOOKMARK_GROUP_EXTRACT` | [提取当前群组中所有书签行至新文件命令](../../cmd/bookmarks/bookmark_group_extract) |
| 4594 | `EEID_BOOKMARK_GROUP_CLEAR` | [清除当前群组中的所有书签命令](../../cmd/bookmarks/bookmark_group_clear) |
| 4595 | `EEID_BOOKMARK_GROUP_INVERT` | [反转当前群组中的书签命令](../../cmd/bookmarks/bookmark_group_invert) |
| 4596 | `EEID_BOOKMARK_GROUP_DELETE` | [删除当前群组中书签行命令](../../cmd/bookmarks/bookmark_group_delete) |
| 23285 | `EEID_BOOKMARK_BAR` | [书签命令](../../cmd/bookmarks/bookmark_bar) |

## 搜索类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3904 | `EEID_FILTERBAR_BROWSE_EXP_F` | [浏览筛选表达式 (筛选工具栏) 命令](../../cmd/search/filterbar_browse_exp_f) |
| 3905 | `EEID_FILTERBAR_REFRESH` | [刷新 (筛选工具栏) 命令](../../cmd/search/filterbar_refresh) |
| 3906 | `EEID_FILTERBAR_INCREMENTAL` | [增量搜索 (筛选工具栏) 命令](../../cmd/search/filterbar_incremental) |
| 3907 | `EEID_FILTERBAR_CASE` | [匹配大小写 (筛选工具栏) 命令](../../cmd/search/filterbar_case) |
| 3908 | `EEID_FILTERBAR_REG_EXP` | [使用正则表达式 (筛选工具栏) 命令](../../cmd/search/filterbar_reg_exp) |
| 3909 | `EEID_FILTERBAR_ESCAPE` | [使用转义序列 (筛选工具栏) 命令](../../cmd/search/filterbar_escape) |
| 3910 | `EEID_FILTERBAR_ONLY_WORD` | [匹配整个单词 (筛选工具栏) 命令](../../cmd/search/filterbar_only_word) |
| 3912 | `EEID_FOCUS_FILTER_BAR` | [将焦点设置在筛选工具栏命令](../../cmd/search/focus_filter_bar) |
| 3913 | `EEID_CLOSE_FILTER_BAR` | [关闭筛选工具栏命令](../../cmd/search/close_filter_bar) |
| 3914 | `EEID_FILTERBAR_ABORT` | [中止 (筛选工具栏) 命令](../../cmd/search/filterbar_abort) |
| 3915 | `EEID_FILTERBAR_LIMIT` | [阻止多行更改 (筛选工具栏) 命令](../../cmd/search/filterbar_limit) |
| 3916 | `EEID_FILTERBAR_NEGATIVE` | [反向 (筛选工具栏) 命令](../../cmd/search/filterbar_negative) |
| 3919 | `EEID_FILTERBAR_ADVANCED` | [高级筛选 (筛选工具栏) 命令](../../cmd/search/filterbar_advanced) |
| 3923 | `EEID_FINDBAR_ADVANCED` | [高级 (查找工具栏) 命令](../../cmd/search/findbar_advanced) |
| 3927 | `EEID_FILTERBAR_BOOKMARK` | [全部设为书签 (筛选工具栏) 命令](../../cmd/search/filterbar_bookmark) |
| 3928 | `EEID_FILTERBAR_EXTRACT` | [提取所有行 (筛选工具栏) 命令](../../cmd/search/filterbar_extract) |
| 3953 | `EEID_QL_SYMBOLS` | [搜索符号指令 {{win}}](../../cmd/search/ql_symbols) |
| 4004 | `EEID_FILTERBAR_BOOKMARKED_ONLY` | [仅书签行 (筛选工具栏) 命令](../../cmd/search/filterbar_bookmarked_only) |
| 4005 | `EEID_FILTERBAR_UNBOOKMARKED_ONLY` | [仅未标记书签的行 (筛选工具栏) 命令](../../cmd/search/filterbar_unbookmarked_only) |
| 4006 | `EEID_FILTERBAR_MATCH_NL` | [匹配换行符 (筛选工具栏) 命令](../../cmd/search/filterbar_match_nl) |
| 4007 | `EEID_FILTERBAR_CR_ONLY` | [仅 CR (筛选工具栏) 命令](../../cmd/search/filterbar_cr_only) |
| 4008 | `EEID_FILTERBAR_LF_ONLY` | [仅 LF (筛选工具栏) 命令](../../cmd/search/filterbar_lf_only) |
| 4009 | `EEID_FILTERBAR_CR_LF` | [CR+LF (筛选工具栏) 命令](../../cmd/search/filterbar_cr_lf) |
| 4010 | `EEID_FILTERBAR_NL_OTHERS` | [其他 (筛选工具栏) 命令](../../cmd/search/filterbar_nl_others) |
| 4013 | `EEID_FILTERBAR_NUMBER_RANGE` | [使用数字范围 (筛选工具栏) 命令](../../cmd/search/filterbar_number_range) |
| 4014 | `EEID_FINDBAR_NUMBER_RANGE` | [使用数字范围 (查找工具栏) 命令](../../cmd/search/findbar_number_range) |
| 4032 | `EEID_FILTERBAR_WHOLE_STRING` | [匹配整个字符串 (筛选工具栏) 命令](../../cmd/search/filterbar_whole_string) |
| 4041 | `EEID_EXTRACT_FREQUENT` | [提取常用字符串命令](../../cmd/search/extract_frequent) |
| 4049 | `EEID_FIND_LONGEST` | [查找最长行/单元格命令](../../cmd/search/find_longest) |
| 4050 | `EEID_FIND_SHORTEST` | [查找非空最短行/单元格命令](../../cmd/search/find_shortest) |
| 4064 | `EEID_FIND_EMPTY_OR_SHORTEST` | [查找最短行/单元格命令](../../cmd/search/find_empty_or_shortest) |
| 4070 | `EEID_FINDBAR_FIND_DLG` | [<< 查找(查找工具栏) 命令](../../cmd/search/findbar_find_dlg) |
| 4084 | `EEID_FILTERBAR_EXTRACT_MATCHES` | [提取匹配字符串 (筛选工具栏) 命令](../../cmd/search/filterbar_extract_matches) |
| 4086 | `EEID_FILTERBAR_EXTRACT_OPTIONS` | [提取选项 (筛选工具栏) 命令](../../cmd/search/filterbar_extract_options) |
| 4200 | `EEID_EDIT_FIND` | [查找命令](../../cmd/search/edit_find) |
| 4201 | `EEID_EDIT_REPLACE` | [替换命令](../../cmd/search/edit_replace) |
| 4202 | `EEID_EDIT_REPEAT` | [查找下一个命令](../../cmd/search/edit_repeat) |
| 4203 | `EEID_EDIT_REPEAT_BACK` | [查找上一个命令](../../cmd/search/edit_repeat_back) |
| 4204 | `EEID_FIND_NEXT_WORD` | [查找下一个字命令](../../cmd/search/find_next_word) |
| 4205 | `EEID_FIND_PREV_WORD` | [查找上一个字命令](../../cmd/search/find_prev_word) |
| 4206 | `EEID_ERASE_FIND_HILITE` | [取消查找高亮命令](../../cmd/search/erase_find_hilite) |
| 4207 | `EEID_GREP` | [在文件中查找命令](../../cmd/search/grep) |
| 4325 | `EEID_RETRIEVE_FIND_TEXT` | [设置当前单词为查找字符串命令](../../cmd/search/retrieve_find_text) |
| 4362 | `EEID_REPLACE_IN_FILES` | [在文件中替换命令](../../cmd/search/replace_in_files) |
| 4375 | `EEID_FIND_NEXT_UNICODE` | [查找下一个警告/Unicode 字符命令](../../cmd/search/find_next_unicode) |
| 4376 | `EEID_FIND_PREV_UNICODE` | [查找上一个警告/Unicode 字符命令](../../cmd/search/find_prev_unicode) |
| 4377 | `EEID_ERASE_UNICODE_HILITE` | [取消 Unicode 高亮命令](../../cmd/search/erase_unicode_hilite) |
| 4446 | `EEID_RETRIEVE_REPLACE_TEXT` | [设置当前单词为替换字符串命令](../../cmd/search/retrieve_replace_text) |
| 4447 | `EEID_REPLACE_NEXT` | [替换下一个命令](../../cmd/search/replace_next) |
| 4565 | `EEID_FOCUS_FIND_BAR` | [将焦点设置在查找工具栏命令](../../cmd/search/focus_find_bar) |
| 4567 | `EEID_FINDBAR_BROWSE_EXP_F` | [浏览“查找”表达式 (查找工具栏) 命令](../../cmd/search/findbar_browse_exp_f) |
| 4568 | `EEID_FINDBAR_BROWSE_EXP_R` | [浏览“替换”表达式 (查找工具栏) 命令](../../cmd/search/findbar_browse_exp_r) |
| 4569 | `EEID_FINDBAR_FIND_PREV` | [查找上一个 (查找工具栏) 命令](../../cmd/search/findbar_find_prev) |
| 4570 | `EEID_FINDBAR_FIND_NEXT` | [查找下一个 (查找工具栏) 命令](../../cmd/search/findbar_find_next) |
| 4571 | `EEID_FINDBAR_INCREMENTAL` | [增量搜索 (查找工具栏) 命令](../../cmd/search/findbar_incremental) |
| 4572 | `EEID_FINDBAR_OPEN_DOC` | [搜索群组中所有打开的文档 (查找工具栏) 命令](../../cmd/search/findbar_open_doc) |
| 4573 | `EEID_FINDBAR_CASE` | [匹配大小写 (查找工具栏) 命令](../../cmd/search/findbar_case) |
| 4574 | `EEID_FINDBAR_REG_EXP` | [使用正则表达式 (查找工具栏) 命令](../../cmd/search/findbar_reg_exp) |
| 4575 | `EEID_FINDBAR_ESCAPE` | [使用转义序列 (查找工具栏) 命令](../../cmd/search/findbar_escape) |
| 4576 | `EEID_FINDBAR_ONLY_WORD` | [匹配整个单词 (查找工具栏) 命令](../../cmd/search/findbar_only_word) |
| 4577 | `EEID_FINDBAR_AROUND` | [循环 (查找工具栏) 命令](../../cmd/search/findbar_around) |
| 4578 | `EEID_FINDBAR_COUNT` | [匹配次数 (查找工具栏) 命令](../../cmd/search/findbar_count) |
| 4579 | `EEID_FINDBAR_REPLACE_DLG` | [替换 >\> (查找工具栏) 命令](../../cmd/search/findbar_replace_dlg) |
| 4580 | `EEID_FINDBAR_SEL_ONLY` | [仅限于选区内 (查找工具栏) 命令](../../cmd/search/findbar_sel_only) |
| 4581 | `EEID_FINDBAR_REPLACE_NEXT` | [替换下一个 (查找工具栏) 命令](../../cmd/search/findbar_replace_next) |
| 4582 | `EEID_FINDBAR_REPLACE_ALL` | [替换全部 (查找工具栏) 命令](../../cmd/search/findbar_replace_all) |
| 4584 | `EEID_CLOSE_FIND_BAR` | [关闭查找工具栏命令](../../cmd/search/close_find_bar) |
| 4603 | `EEID_SELECT_ALL_OCCURRENCES` | [选择所有匹配结果命令](../../cmd/search/select_all_occurrences) |
| 4604 | `EEID_ADD_NEXT_OCCURRENCE` | [添加下一个匹配结果命令](../../cmd/search/add_next_occurrence) |
| 4605 | `EEID_ADD_NEXT2_OCCURRENCE` | [添加下下个匹配结果命令](../../cmd/search/add_next2_occurrence) |
| 23235 | `EEID_FILTERBAR_FUZZY` | [模糊匹配 (筛选工具栏) 命令](../../cmd/search/filterbar_fuzzy) |
| 23236 | `EEID_FINDBAR_FUZZY` | [模糊匹配 (查找工具栏) 命令](../../cmd/search/findbar_fuzzy) |
| 23242 | `EEID_GO_TO_DEFINITION` | [转到定义命令 {{win}}](../../cmd/search/go_to_definition) |

## 查看类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3862 | `EEID_ADD_REMOVE_GUIDE` | [添加/删除用户自定义参考线命令](../../cmd/view/add_remove_guide) |
| 3863 | `EEID_VIEW_USER_DEFINED_GUIDES` | [用户自定义参考线命令](../../cmd/view/view_user_defined_guides) |
| 3872 | `EEID_OUTLINE_BAR` | [大纲栏命令](../../cmd/view/outline_bar) |
| 3873 | `EEID_OUTLINE_GUIDE` | [大纲导航命令](../../cmd/view/outline_guide) |
| 3874 | `EEID_OUTLINE_BAR_GUIDE` | [切换大纲栏和导航命令](../../cmd/view/outline_bar_guide) |
| 3875 | `EEID_OUTLINE_POPUP` | [大纲显示（弹出菜单）命令](../../cmd/view/outline_popup) |
| 3876 | `EEID_RESET_FONT_SIZE` | [重设字体大小命令](../../cmd/view/reset_font_size) |
| 3877 | `EEID_SET_DEFAULT_FONT_SIZE` | [把当前字体大小设为默认值命令](../../cmd/view/set_default_font_size) |
| 3890 | `EEID_SHOW_SV_BAR` | [CSV 工具栏命令](../../cmd/view/show_sv_bar) |
| 3911 | `EEID_SHOW_FILTER_BAR` | [筛选工具栏命令](../../cmd/view/show_filter_bar) |
| 3949 | `EEID_TOGGLE_OUTPUT_WRAP` | [按窗口换行 (输出栏) 命令](../../cmd/view/toggle_output_wrap) |
| 3967 | `EEID_SHOW_CELL_BAR` | [单元格工具栏命令](../../cmd/view/show_cell_bar) |
| 3968 | `EEID_CELL_BAR_OPTIONS` | [单元格工具栏选项（弹出）命令](../../cmd/view/cell_bar_options) |
| 3969 | `EEID_CELL_BAR_AUTO_SHOW` | [自动显示/隐藏单元格工具栏命令](../../cmd/view/auto_show_hide_cell_bar) |
| 3970 | `EEID_CELL_BAR_AUTO_FOCUS` | [自动设置焦点(单元格工具栏)命令](../../cmd/view/auto_set_focus) |
| 3971 | `EEID_CELL_BAR_AUTO_HEIGHT` | [自动调节高度(单元格工具栏)命令](../../cmd/view/auto_adjust_height) |
| 3997 | `EEID_USE_DIRECT_WRITE` | [使用 DirectWrite 命令 {{win}}](../../cmd/view/use_directwrite) |
| 4011 | `EEID_CLEAR_SAVED_MARKERS` | [清除保存过的行的标记命令](../../cmd/view/clear_saved_markers) |
| 4038 | `EEID_TOGGLE_VALIDATION_BAR` | [语法检查器命令](../../cmd/view/toggle_validation_bar) |
| 4040 | `EEID_VIEW_ALL_MARKS` | [所有段落标记命令](../../cmd/view/view_all_marks) |
| 4042 | `EEID_MARKER_COUNT_MATCHES` | [计算标记匹配数命令](../../cmd/view/marker_count_matches) |
| 4043 | `EEID_MARKER_CLEAR_COUNT` | [清除标记匹配计数命令](../../cmd/view/marker_clear_count) |
| 4061 | `EEID_TOGGLE_NOTIFICATIONS` | [通知栏命令](../../cmd/view/toggle_notifications) |
| 4068 | `EEID_ALL_BASIC_TOOLBARS` | [切换所有基本工具栏命令](../../cmd/view/all_basic_toolbars) |
| 4069 | `EEID_ALL_SPECIAL_TOOLBARS` | [切换所有特殊工具栏命令](../../cmd/view/all_special_toolbars) |
| 4072 | `EEID_MAIN_MENU` | [主菜单命令 {{win}}](../../cmd/view/main_menu) |
| 4208 | `EEID_WRAP_NONE` | [不换行命令](../../cmd/view/wrap_none) |
| 4209 | `EEID_WRAP_BY_CHAR` | [按字符换行命令](../../cmd/view/wrap_by_char) |
| 4210 | `EEID_WRAP_BY_WINDOW` | [按窗口换行命令](../../cmd/view/wrap_by_window) |
| 4212 | `EEID_VIEW_STATUS_BAR` | [状态栏命令](../../cmd/view/view_status_bar) |
| 4213 | `EEID_WATCH_CHAR_CODE` | [字符代码值命令](../../cmd/view/watch_char_code) |
| 4218 | `EEID_FONT` | [自定义字体命令](../../cmd/view/font) |
| 4282 | `EEID_FONT_POPUP` | [字体命令](../../cmd/view/font_popup) |
| 4285 | `EEID_SHOW_PLUGINS_BAR` | [插件工具栏命令](../../cmd/view/show_plugins_bar) |
| 4318 | `EEID_WRAP_BY_PAPER` | [按页面换行命令](../../cmd/view/wrap_by_paper) |
| 4319 | `EEID_SHOW_TOOLS_BAR` | [外部工具栏命令](../../cmd/view/show_tools_bar) |
| 4340 | `EEID_SHOW_BAR_TITLE` | [显示工具栏标题命令](../../cmd/view/show_bar_title) |
| 4341 | `EEID_LOCK_TOOLBARS` | [锁定工具栏命令](../../cmd/view/lock_toolbars) |
| 4370 | `EEID_VIEW_MARKS` | [段落标记命令](../../cmd/view/view_marks) |
| 4373 | `EEID_INCREASE_FONT_SIZE` | [增大字体大小命令](../../cmd/view/increase_font_size) |
| 4374 | `EEID_DECREASE_FONT_SIZE` | [减小字体大小命令](../../cmd/view/decrease_font_size) |
| 4398 | `EEID_SORT_FILE_NAME` | [按名称排列命令](../../cmd/view/sort_file_name) |
| 4399 | `EEID_SORT_TYPE` | [按类型排列命令](../../cmd/view/sort_type) |
| 4400 | `EEID_SORT_MODIFIED` | [按修改时间排列命令](../../cmd/view/sort_modified) |
| 4401 | `EEID_SORT_ZORDER` | [按激活顺序排列命令](../../cmd/view/sort_zorder) |
| 4402 | `EEID_SORT_ASCENDING` | [升序命令](../../cmd/view/sort_ascending) |
| 4403 | `EEID_SORT_DESCENDING` | [降序命令](../../cmd/view/sort_descending) |
| 4404 | `EEID_AUTO_SORT` | [自动排列命令](../../cmd/view/auto_sort) |
| 4420 | `EEID_VIEW_OUTPUT` | [输出栏命令](../../cmd/view/view_output) |
| 4421 | `EEID_SHOW_MACROS_BAR` | [宏工具栏命令](../../cmd/view/show_macros_bar) |
| 4422 | `EEID_REFRESH_TOOLBARS` | [刷新工具栏命令](../../cmd/view/refresh_toolbars) |
| 4448 | `EEID_VIEW_FUNCTION_BAR` | [快捷功能栏命令](../../cmd/view/view_function_bar) |
| 4449 | `EEID_LARGE_FILE_BAR` | [大文件控制器命令](../../cmd/view/large_file_bar) |
| 4452 | `EEID_OUTPUT_CLEAR` | [清空输出栏命令](../../cmd/view/output_clear) |
| 4453 | `EEID_FULL_SCREEN` | [布局 1命令](../../cmd/view/full_screen) |
| 4530 | `EEID_VIEW_LINE_NUMBERS` | [行号命令](../../cmd/view/view_line_numbers) |
| 4531 | `EEID_VIEW_RULER` | [标尺命令](../../cmd/view/view_ruler) |
| 4532 | `EEID_VIEW_RETURN` | [换行符命令](../../cmd/view/view_return) |
| 4533 | `EEID_VIEW_EOF` | [EOF 命令](../../cmd/view/view_eof) |
| 4534 | `EEID_VIEW_TAB` | [制表符命令](../../cmd/view/view_tab) |
| 4535 | `EEID_VIEW_SPACE` | [空格命令](../../cmd/view/view_space) |
| 4536 | `EEID_VIEW_WIDE_SPACE` | [全角空格命令](../../cmd/view/view_wide_space) |
| 4537 | `EEID_VIEW_CR_LF_SEPARATE` | [用不同标记显示 CR 和 LF 命令](../../cmd/view/view_cr_lf_separate) |
| 4538 | `EEID_VIEW_CONTROL` | [控制字符命令](../../cmd/view/view_control) |
| 4539 | `EEID_VIEW_INDENT_GUIDES` | [缩进参考线命令](../../cmd/view/view_indent_guides) |
| 4540 | `EEID_TOGGLE_AUTO_INDENT` | [自动缩进命令](../../cmd/view/toggle_auto_indent) |
| 4541 | `EEID_TOGGLE_SPACES_TAB` | [插入空格代替制表符命令](../../cmd/view/toggle_spaces_tab) |
| 4542 | `EEID_TOGGLE_WRAP_INDENT` | [换行缩进命令](../../cmd/view/toggle_wrap_indent) |
| 4549 | `EEID_TOGGLE_OUTPUT_SHORTCUTS` | [启用快捷键 (输出栏) 命令](../../cmd/view/toggle_output_shortcuts) |
| 4550 | `EEID_TAB_COLUMN_POPUP` | [Tab 列命令](../../cmd/view/tab_column_popup) |
| 4551 | `EEID_INDENT_COLUMN_POPUP` | [缩进列命令](../../cmd/view/indent_column_popup) |
| 4559 | `EEID_SHOW_FIND_BAR` | [查找工具栏命令](../../cmd/view/show_find_bar) |
| 4561 | `EEID_SHOW_MARKERS_BAR` | [标记工具栏命令](../../cmd/view/show_markers_bar) |
| 4585 | `EEID_MARKER_ENABLE_ALL` | [启用全部标记命令](../../cmd/view/marker_enable_all) |
| 4586 | `EEID_MARKER_DISABLE_ALL` | [禁用全部标记命令](../../cmd/view/marker_disable_all) |
| 4587 | `EEID_MARKER_DELETE_ALL` | [删除全部标记命令](../../cmd/view/marker_delete_all) |
| 4736–4799 | `EEID_MRU_FONT1 ... + 63` | [字体列表命令](../../cmd/view/mru_font1) |
| 8704 | `EEID_CHARSET_DEFAULT` | [标准字体命令 {{win}}](../../cmd/view/charset_default) |
| 8705 | `EEID_CHARSET_ARABIC` | [阿拉伯文字体命令 {{win}}](../../cmd/view/charset_arabic) |
| 8706 | `EEID_CHARSET_BALTIC` | [波罗的海文字体命令 {{win}}](../../cmd/view/charset_baltic) |
| 8707 | `EEID_CHARSET_CENTRAL_EUROPE` | [中欧文字体命令 {{win}}](../../cmd/view/charset_central_europe) |
| 8708 | `EEID_CHARSET_CHINESE_SIMPLIFIED` | [简体中文字体命令 {{win}}](../../cmd/view/charset_chinese_simplified) |
| 8709 | `EEID_CHARSET_CHINESE_TRADITIONAL` | [繁体中文字体命令 {{win}}](../../cmd/view/charset_chinese_traditional) |
| 8710 | `EEID_CHARSET_CYRILLIC` | [西里尔文字体命令 {{win}}](../../cmd/view/charset_cyrillic) |
| 8711 | `EEID_CHARSET_GREEK` | [希腊文字体命令 {{win}}](../../cmd/view/charset_greek) |
| 8712 | `EEID_CHARSET_HEBREW` | [希伯来文字体命令 {{win}}](../../cmd/view/charset_hebrew) |
| 8713 | `EEID_CHARSET_JAPANESE` | [日文字体命令 {{win}}](../../cmd/view/charset_japanese) |
| 8714 | `EEID_CHARSET_KOREAN` | [韩文字体命令 {{win}}](../../cmd/view/charset_korean) |
| 8715 | `EEID_CHARSET_THAI` | [泰文字体命令 {{win}}](../../cmd/view/charset_thai) |
| 8716 | `EEID_CHARSET_TURKISH` | [土耳其文字体命令 {{win}}](../../cmd/view/charset_turkish) |
| 8717 | `EEID_CHARSET_VIETNAMESE` | [越南文字体命令 {{win}}](../../cmd/view/charset_vietnamese) |
| 8718 | `EEID_CHARSET_WESTERN_EUROPE` | [西欧文字体命令 {{win}}](../../cmd/view/charset_western_europe) |
| 8719 | `EEID_CHARSET_OEM` | [OEM/DOS字体命令 {{win}}](../../cmd/view/charset_oem) |
| 22592–22607 | `EEID_LAYOUT1 ... + 15` | [布局命令](../../cmd/view/layout1) |
| 22976–23231 | `EEID_TOOLBAR1 ... + 255` | [切换工具栏命令](../../cmd/view/toolbar1) |
| 23241 | `EEID_TAG_LINKS` | [标签链接命令](../../cmd/view/tag_links) |
| 23243 | `EEID_VIEW_WEB` | [网页浏览器命令](../../cmd/view/view_web) |
| 23251 | `EEID_SHOW_FAVORITES_BAR` | [收藏夹工具栏命令](../../cmd/view/show_favorites_bar) |
| 23274 | `EEID_SHOW_MARKDOWN_BAR` | [Markdown/HTML 工具栏命令](../../cmd/view/show_markdown_bar) |
| 23287 | `EEID_SHOW_SNIPPETS_BAR` | [代码片段工具栏命令](../../cmd/view/show_snippets_bar) |

## CSV 类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3880 | `EEID_HEADING_TOGGLE` | [切换标题（冻结或取消冻结窗格）命令](../../cmd/csv/heading_toggle) |
| 3881 | `EEID_HEADING_SET` | [设置标题（冻结窗格）命令](../../cmd/csv/heading_set) |
| 3882 | `EEID_HEADING_RESET` | [列标题 0 命令](../../cmd/csv/heading_reset) |
| 3883 | `EEID_CONVERT_TO_FIXED_WIDTH` | [转换为固定列宽命令](../../cmd/csv/convert_to_fixed_width) |
| 3884 | `EEID_ADD_REMOVE_SEPARATOR` | [添加/删除分隔符命令](../../cmd/csv/add_remove_separator) |
| 3885 | `EEID_AUTO_ADD_SEPARATORS` | [自动添加分隔符命令](../../cmd/csv/auto_add_separators) |
| 3886 | `EEID_REMOVE_ALL_SEPARATORS` | [删除所有分隔符命令](../../cmd/csv/remove_all_separators) |
| 3887 | `EEID_INSERT_COLUMN` | [在左边插入一列命令](../../cmd/csv/insert_column) |
| 3888 | `EEID_ADD_COLUMN` | [添加列命令](../../cmd/csv/add_column) |
| 3891 | `EEID_CSV_CONVERTER` | [CSV 转换器命令](../../cmd/csv/csv_converter) |
| 3893 | `EEID_SV_SEP_POPUP` | [列/分隔符 (弹出菜单) 命令](../../cmd/csv/sv_sep_popup) |
| 3894 | `EEID_HEADING_1` | [列标题 1 命令](../../cmd/csv/heading_1) |
| 3895 | `EEID_HEADING_2` | [列标题 2 命令](../../cmd/csv/heading_2) |
| 3896 | `EEID_HEADING_3` | [列标题 3 命令](../../cmd/csv/heading_3) |
| 3897 | `EEID_HEADING_4` | [列标题 4 命令](../../cmd/csv/heading_4) |
| 3898 | `EEID_HEADING_POPUP` | [标题 (弹出) 命令](../../cmd/csv/heading_popup) |
| 3899 | `EEID_SV_POPUP` | [CSV 模式 (弹出菜单) 命令](../../cmd/csv/sv_popup) |
| 3900 | `EEID_READ_ONLY_HEADINGS` | [列标题只读命令](../../cmd/csv/read_only_headings) |
| 3901 | `EEID_ADJUST_COLUMN_VISIBLE` | [调整分隔符位置 (仅可见行) 命令](../../cmd/csv/adjust_column_visible) |
| 3902 | `EEID_REMOVE_UNNECESSARY_QUOTES` | [删除不需要的引号命令](../../cmd/csv/remove_unnecessary_quotes) |
| 3921 | `EEID_JOIN_CSV` | [合并 CSV 命令](../../cmd/csv/join_csv) |
| 3922 | `EEID_REMOVE_EMBEDDED_NL` | [删除嵌入式换行符命令](../../cmd/csv/remove_embedded_nl) |
| 3930 | `EEID_EXTRACT_COLUMNS` | [提取列命令](../../cmd/csv/extract_columns) |
| 3931 | `EEID_SELECT_COLUMN_WITH_HEADINGS` | [选择包括标题的 CSV 列命令](../../cmd/csv/select_column_with_headings) |
| 3959 | `EEID_CSV_CELL_MODE` | [单元格选择模式命令](../../cmd/csv/csv_cell_mode) |
| 3960 | `EEID_CSV_EDIT_CELL` | [编辑单元格 (仅限单元格选择模式) 命令](../../cmd/csv/csv_edit_cell) |
| 3965 | `EEID_INSERT_COLUMN_RIGHT` | [在右边插入一列命令](../../cmd/csv/insert_column_right) |
| 3966 | `EEID_ADD_QUOTES` | [为所有单元格添加引号命令](../../cmd/csv/add_quotes) |
| 3985 | `EEID_HEADER_TOGGLE` | [列标题命令](../../cmd/csv/header_toggle) |
| 3986 | `EEID_HEADER_NUM` | [用从1开始的数字字符作为列标题命令](../../cmd/csv/header_num) |
| 3987 | `EEID_HEADER_ALPHA` | [用字母字符作为列标题命令](../../cmd/csv/header_alpha) |
| 3988 | `EEID_HEADER_ZERO_BASE` | [用从0开始的数字字符作为列标题命令](../../cmd/csv/header_zero_base) |
| 3991 | `EEID_FLASH_FILL` | [快速填充 (仅限单元格选择模式) 命令](../../cmd/csv/flash_fill) |
| 3993 | `EEID_MAKE_COLUMNS_SAME` | [使列数相同命令](../../cmd/csv/make_columns_same) |
| 3998 | `EEID_DUPLICATE_COLUMN` | [重复列命令](../../cmd/csv/duplicate_column) |
| 4017 | `EEID_RIGHT_EDGE` | [右边缘 (仅限单元格选择模式) 命令](../../cmd/csv/right_edge) |
| 4018 | `EEID_LEFT_EDGE` | [左边缘 (仅限单元格选择模式) 命令](../../cmd/csv/left_edge) |
| 4019 | `EEID_TOP_EDGE` | [上边缘 (仅限单元格选择模式) 命令](../../cmd/csv/top_edge) |
| 4020 | `EEID_BOTTOM_EDGE` | [下边缘 (仅限单元格选择模式) 命令](../../cmd/csv/bottom_edge) |
| 4021 | `EEID_SHIFT_RIGHT_EDGE` | [扩展到右边缘 (仅限单元格选择模式) 命令](../../cmd/csv/shift_right_edge) |
| 4022 | `EEID_SHIFT_LEFT_EDGE` | [扩展到左边缘 (仅限单元格选择模式) 命令](../../cmd/csv/shift_left_edge) |
| 4023 | `EEID_SHIFT_TOP_EDGE` | [扩展到上边缘 (仅限单元格选择模式) 命令](../../cmd/csv/shift_top_edge) |
| 4024 | `EEID_SHIFT_BOTTOM_EDGE` | [扩展到下边缘 (仅限单元格选择模式) 命令](../../cmd/csv/shift_bottom_edge) |
| 4033 | `EEID_CLEAR_CONTENTS` | [清除内容 (仅限单元格选择模式) 命令](../../cmd/csv/clear_contents) |
| 4046 | `EEID_MOVE_COLUMN` | [移动/复制列命令](../../cmd/csv/move_column) |
| 4047 | `EEID_COMBINE_COLUMNS` | [合并列命令](../../cmd/csv/combine_columns) |
| 4052 | `EEID_RESET_COLUMN_WIDTH` | [重置列宽命令](../../cmd/csv/reset_column_width) |
| 4057 | `EEID_SPLIT_COLUMN` | [拆分列命令](../../cmd/csv/split_column) |
| 4060 | `EEID_COMBINE_LINES` | [合并行命令](../../cmd/csv/combine_lines) |
| 4067 | `EEID_CSV_HIDE_QUOTES` | [临时隐藏引号命令](../../cmd/csv/csv_hide_quotes) |
| 4077 | `EEID_CSV_NEXT_CELL` | [下一单元格（仅限单元格选择模式） 命令](../../cmd/csv/csv_next_cell) |
| 4078 | `EEID_CSV_PREV_CELL` | [上一单元格（仅限单元格选择模式） 命令](../../cmd/csv/csv_prev_cell) |
| 4079 | `EEID_CSV_UP` | [上方单元格（仅限单元格选择模式） 命令](../../cmd/csv/csv_up) |
| 4080 | `EEID_CSV_DOWN` | [下方单元格（仅限单元格选择模式） 命令](../../cmd/csv/csv_down) |
| 4081 | `EEID_PIVOT_TABLE` | [数据透视表命令](../../cmd/csv/pivot_table) |
| 4082 | `EEID_TRANSPOSE` | [转置命令](../../cmd/csv/transpose) |
| 4083 | `EEID_UNPIVOT` | [逆透视命令](../../cmd/csv/unpivot) |
| 4087 | `EEID_HIDE_COLUMN` | [隐藏列命令](../../cmd/csv/hide_column) |
| 4088 | `EEID_UNHIDE_COLUMN` | [取消隐藏列命令](../../cmd/csv/unhide_column) |
| 4091 | `EEID_ROW_HEADING_RESET` | [行标题 0 命令](../../cmd/csv/row_heading_reset) |
| 4092 | `EEID_ROW_HEADING_1` | [行标题 1 命令](../../cmd/csv/row_heading_1) |
| 4093 | `EEID_ROW_HEADING_2` | [行标题 2 命令](../../cmd/csv/row_heading_2) |
| 4094 | `EEID_ROW_HEADING_3` | [行标题 3 命令](../../cmd/csv/row_heading_3) |
| 4095 | `EEID_ROW_HEADING_4` | [行标题 4 命令](../../cmd/csv/row_heading_4) |
| 4459 | `EEID_MODE_CSV` | [CSV 模式命令](../../cmd/csv/mode_csv) |
| 4460 | `EEID_ADJUST_COLUMN` | [调整分隔符位置 (整个文档) 命令](../../cmd/csv/adjust_column) |
| 4461 | `EEID_SELECT_COLUMN` | [选择不包括标题的 CSV 列命令](../../cmd/csv/select_column) |
| 4471 | `EEID_MODE_TSV` | [TSV 模式命令](../../cmd/csv/mode_tsv) |
| 4472 | `EEID_MODE_NORMAL` | [标准模式命令](../../cmd/csv/mode_normal) |
| 4476 | `EEID_MODE_DSV` | [用户定义的 DSV 模式命令](../../cmd/csv/mode_dsv) |
| 4489 | `EEID_SELECT_CELL` | [选择单元格命令](../../cmd/csv/select_cell) |
| 4490 | `EEID_NEXT_CELL` | [下一单元格命令](../../cmd/csv/next_cell) |
| 4491 | `EEID_PREV_CELL` | [上一单元格命令](../../cmd/csv/prev_cell) |
| 22528–22591 | `EEID_SV_MODE ... + 63` | [CSV (多个条目) 命令](../../cmd/csv/sv_mode) |
| 22656–22719 | `EEID_CONVERT_TO_SV ... + 63` | [转换为 CSV (多个条目) 命令](../../cmd/csv/convert_to_sv) |
| 23232 | `EEID_ALIGN_LEFT` | [左对齐命令](../../cmd/csv/align_left) |
| 23233 | `EEID_ALIGN_CENTER` | [居中对齐命令](../../cmd/csv/align_center) |
| 23234 | `EEID_ALIGN_RIGHT` | [右对齐命令](../../cmd/csv/align_right) |
| 23239 | `EEID_MANAGE_COLUMNS` | [管理列命令](../../cmd/csv/manage_columns) |

## 排序类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3903 | `EEID_SORT_MULTI` | [高级排序命令](../../cmd/sort/sort_multi) |
| 3917 | `EEID_SORT_LENGTH_A` | [按文本长度从短到长排序命令](../../cmd/sort/sort_length_a) |
| 3918 | `EEID_SORT_LENGTH_D` | [按文本长度从长到短排序命令](../../cmd/sort/sort_length_d) |
| 3920 | `EEID_DELETE_DUPLICATE_ADVANCED` | [删除/把重复行设为书签 (高级) 命令](../../cmd/sort/delete_duplicate_advanced) |
| 3945 | `EEID_SORT_WORDS_A` | [按字数从少到多排序命令](../../cmd/sort/sort_words_a) |
| 3946 | `EEID_SORT_WORDS_D` | [按字数从多到少排序命令](../../cmd/sort/sort_words_d) |
| 3972 | `EEID_SORT_DATE_A` | [按日期和时间从旧到新排序命令](../../cmd/sort/sort_date_a) |
| 3973 | `EEID_SORT_DATE_D` | [按日期和时间从新到旧排序命令](../../cmd/sort/sort_date_d) |
| 4001 | `EEID_SORT_OCCURRENCE_A` | [按出现次数升序排序命令](../../cmd/sort/sort_occurrence_a) |
| 4002 | `EEID_SORT_OCCURRENCE_D` | [按出现次数降序排序命令](../../cmd/sort/sort_occurrence_d) |
| 4003 | `EEID_SORT_RANDOM` | [随机排序命令](../../cmd/sort/sort_random) |
| 4034 | `EEID_SORT_IPV4_A` | [IPv4 地址升序排序命令](../../cmd/sort/sort_ipv4_a) |
| 4035 | `EEID_SORT_IPV4_D` | [IPv4 地址降序排序命令](../../cmd/sort/sort_ipv4_d) |
| 4036 | `EEID_SORT_IPV6_A` | [IPv6 地址升序排序命令](../../cmd/sort/sort_ipv6_a) |
| 4037 | `EEID_SORT_IPV6_D` | [IPv6 地址降序排序命令](../../cmd/sort/sort_ipv6_d) |
| 4039 | `EEID_SORT_REVERSE` | [反向排序命令](../../cmd/sort/sort_reverse) |
| 4477 | `EEID_SORT_TEXT_A` | [按字母升序排序命令](../../cmd/sort/sort_text_a) |
| 4478 | `EEID_SORT_TEXT_D` | [按字母降序排序命令](../../cmd/sort/sort_text_d) |
| 4479 | `EEID_SORT_NUM_A` | [按数字升序排序命令](../../cmd/sort/sort_num_a) |
| 4480 | `EEID_SORT_NUM_D` | [按数字降序排序命令](../../cmd/sort/sort_num_d) |
| 4564 | `EEID_DELETE_DUPLICATE` | [删除重复行命令](../../cmd/sort/delete_duplicate) |
| 23237 | `EEID_SORT_SEL` | [排序/删除选区内重复的拆分字符串命令](../../cmd/sort/sort_sel) |
| 23238 | `EEID_SORT_COLUMNS` | [列排序命令](../../cmd/sort/sort_columns) |
| 23286 | `EEID_SORT_SIMILARITY` | [按相似度排序命令](../../cmd/sort/sort_similarity) |

## 比较类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3996 | `EEID_COMPARE_GENERATE_REPORT` | [生成报告命令](../../cmd/diff/compare_generate_report) |
| 4048 | `EEID_COMPARE_JUMP_TO_OTHER` | [跳转到其他命令](../../cmd/diff/compare_jump_to_other) |
| 4085 | `EEID_SPLIT_VIEW_DIRECT` | [拆分视图命令](../../cmd/diff/split_view_direct) |
| 4089 | `EEID_COMPARE_PREV_CHAR` | [上一更改的字符命令](../../cmd/diff/compare_prev_char) |
| 4090 | `EEID_COMPARE_NEXT_CHAR` | [下一更改的字符命令](../../cmd/diff/compare_next_char) |
| 4492 | `EEID_COMPARE_DIRECT` | [比较命令](../../cmd/diff/compare_direct) |
| 4493 | `EEID_COMPARE_OPTIONS` | [使用选项比较命令](../../cmd/diff/compare_options) |
| 4494 | `EEID_COMPARE_RESCAN` | [重新扫描命令](../../cmd/diff/compare_rescan) |
| 4495 | `EEID_SYNC_SCROLL_DIRECT` | [同步滚动命令](../../cmd/diff/sync_scroll_direct) |
| 4496 | `EEID_SYNC_SCROLL_OPTIONS` | [使用选项同步滚动命令](../../cmd/diff/sync_scroll_options) |
| 4497 | `EEID_COMPARE_RESET` | [重置命令](../../cmd/diff/compare_reset) |
| 4498 | `EEID_IGNORE_LEAD_SPACE` | [忽略前导空白命令](../../cmd/diff/ignore_lead_space) |
| 4499 | `EEID_IGNORE_TRAIL_SPACE` | [忽略末尾空白命令](../../cmd/diff/ignore_trail_space) |
| 4500 | `EEID_IGNORE_EMBEDDED_SPACE` | [忽略内嵌空白命令](../../cmd/diff/ignore_embedded_space) |
| 4501 | `EEID_IGNORE_CASES` | [忽略大小写命令](../../cmd/diff/ignore_cases) |
| 4502 | `EEID_IGNORE_RETURNS` | [忽略换行符命令](../../cmd/diff/ignore_returns) |
| 4503 | `EEID_IGNORE_COMMENT` | [忽略注释命令](../../cmd/diff/ignore_comment) |
| 4504 | `EEID_IGNORE_ENCODING` | [忽略编码命令](../../cmd/diff/ignore_encoding) |
| 4505 | `EEID_SYNC_VERT` | [同步垂直滚动命令](../../cmd/diff/sync_vert) |
| 4506 | `EEID_SYNC_HORZ` | [同步水平滚动命令](../../cmd/diff/sync_horz) |
| 4507 | `EEID_SYNC_CARET` | [同步光标位置命令](../../cmd/diff/sync_caret) |
| 4508 | `EEID_COMPARE_SAVE_OPTIONS` | [保存选项命令](../../cmd/diff/compare_save_options) |
| 4509 | `EEID_COMPARE_PREV` | [上一更改命令](../../cmd/diff/compare_prev) |
| 4510 | `EEID_COMPARE_NEXT` | [下一更改命令](../../cmd/diff/compare_next) |
| 4546 | `EEID_SYNC_RESTORE_POS` | [完成时还原窗口位置命令](../../cmd/diff/sync_restore_pos) |
| 4556 | `EEID_COMPARE_PREV_LINE` | [上一更改的行命令](../../cmd/diff/compare_prev_line) |
| 4557 | `EEID_COMPARE_NEXT_LINE` | [下一更改的行命令](../../cmd/diff/compare_next_line) |
| 4593 | `EEID_COMPARE_BOOKMARK` | [为有改动的行设置书签命令](../../cmd/diff/compare_bookmark) |
| 23247 | `EEID_COPY_TO_OTHER` | [复制到另一窗格命令](../../cmd/diff/copy_to_other) |
| 23248 | `EEID_COPY_ALL_TO_OTHER` | [全部复制到另一窗格命令](../../cmd/diff/copy_all_to_other) |

## 宏类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3954 | `EEID_CUSTOMIZE_MACRO_MY_MACROS` | [自定义宏 \- 我的宏 命令](../../cmd/macros/customize_macro_my_macros) |
| 3955 | `EEID_CUSTOMIZE_MACRO_OPTIONS` | [自定义宏 \- 选项 命令](../../cmd/macros/customize_macro_options) |
| 4066 | `EEID_MACRO_STOP` | [停止宏命令](../../cmd/macros/macro_stop) |
| 4074 | `EEID_MACRO_RUN_CLIPBOARD` | [运行剪贴板宏命令](../../cmd/macros/macro_run_clipboard) |
| 4216 | `EEID_QUICK_MACRO_RECORD` | [开始/停止宏录制命令](../../cmd/macros/quick_macro_record) |
| 4217 | `EEID_QUICK_MACRO_RUN` | [运行宏命令](../../cmd/macros/quick_macro_run) |
| 4346 | `EEID_MACRO_SAVE` | [保存宏命令](../../cmd/macros/macro_save) |
| 4347 | `EEID_MACRO_SELECT` | [选择宏命令](../../cmd/macros/macro_select) |
| 4348 | `EEID_MACRO_EDIT` | [编辑宏命令](../../cmd/macros/macro_edit) |
| 4349 | `EEID_MACRO_SELECT_THIS` | [选择该宏命令](../../cmd/macros/macro_select_this) |
| 4350 | `EEID_CUSTOMIZE_MACRO` | [自定义宏命令](../../cmd/macros/customize_macro) |
| 4360 | `EEID_MACRO_HELP` | [宏参考手册命令](../../cmd/macros/macro_help) |
| 4361 | `EEID_MACRO_HELP_WORD` | [查找宏关键字命令](../../cmd/macros/macro_help_word) |
| 4364 | `EEID_MACRO_RUN_OPTIONS` | [使用临时选项运行宏命令](../../cmd/macros/macro_run_options) |
| 9216–10239 | `EEID_MACRO1 ... + 1023` | [宏列表命令](../../cmd/macros/macro1) |

## 工具类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3847 | `EEID_CONFIG_ASSOCIATE` | [文件关联配置命令](../../cmd/tools/configuration_associations) |
| 3860 | `EEID_RESET_ALL` | [重置所有设置命令](../../cmd/tools/reset_all_settings) |
| 3948 | `EEID_START_WINDOW` | [启动窗口命令](../../cmd/tools/start_window) |
| 3951 | `EEID_QL_COMMANDS` | [搜索命令指令](../../cmd/tools/ql_commands) |
| 3952 | `EEID_QL_OPTIONS` | [搜索选项指令](../../cmd/tools/ql_options) |
| 4219 | `EEID_CUSTOMIZE` | [当前配置属性命令](../../cmd/tools/customize) |
| 4220 | `EEID_CONFIG_POPUP` | [选择配置（弹出菜单）命令](../../cmd/tools/config_popup) |
| 4221 | `EEID_CONFIG` | [定义配置命令](../../cmd/tools/config) |
| 4222 | `EEID_COMMON_SETTINGS` | [自定义命令](../../cmd/tools/common_settings) |
| 4223 | `EEID_FILE_ASSOCIATE` | [与 EmEditor 关联命令 {{win}}](../../cmd/tools/file_associate) |
| 4224 | `EEID_CUSTOMIZE_TOOLBAR` | [自定义工具栏命令](../../cmd/tools/customize_toolbar) |
| 4238 | `EEID_CUSTOMIZE_PLUG_INS` | [自定义插件命令](../../cmd/tools/customize_plug_ins) |
| 4267 | `EEID_ALL_COMMANDS` | [所有命令命令](../../cmd/tools/all_commands) |
| 4270 | `EEID_ALL_PROP` | [所有配置的属性命令](../../cmd/tools/all_prop) |
| 4273 | `EEID_CUSTOMIZE_TRAY` | [自定义托盘图标命令 {{win}}](../../cmd/tools/customize_tray) |
| 4301 | `EEID_CONTEXT_MENU` | [上下文菜单命令](../../cmd/tools/context_menu) |
| 4324 | `EEID_CUSTOMIZE_TOOLS` | [自定义工具命令](../../cmd/tools/customize_tools) |
| 4380 | `EEID_IMPORT_EXPORT` | [导入导出向导命令](../../cmd/tools/import_export) |
| 4429 | `EEID_USER_MENU1` | [用户菜单(1)命令](../../cmd/tools/user_menu1) |
| 4430 | `EEID_USER_MENU2` | [用户菜单(2)命令](../../cmd/tools/user_menu2) |
| 4431 | `EEID_USER_MENU3` | [用户菜单(3)命令](../../cmd/tools/user_menu3) |
| 4432 | `EEID_USER_MENU4` | [用户菜单(4)命令](../../cmd/tools/user_menu4) |
| 4433 | `EEID_USER_MENU5` | [用户菜单(5)命令](../../cmd/tools/user_menu5) |
| 4434 | `EEID_USER_MENU6` | [用户菜单(6)命令](../../cmd/tools/user_menu6) |
| 4435 | `EEID_USER_MENU7` | [用户菜单(7)命令](../../cmd/tools/user_menu7) |
| 4436 | `EEID_USER_MENU8` | [用户菜单(8)命令](../../cmd/tools/user_menu8) |
| 4451 | `EEID_TERMINATE_TOOL` | [终止工具任务命令](../../cmd/tools/terminate_tool) |
| 4455 | `EEID_CUSTOMIZE_JUMP_LIST` | [自定义跳转列表命令 {{win}}](../../cmd/tools/customize_jump_list) |
| 4562 | `EEID_CUSTOMIZE_MARKERS` | [自定义标记命令](../../cmd/tools/customize_markers) |
| 4606 | `EEID_SPLIT_TO_FILES` | [分割文件命令](../../cmd/tools/split_to_files) |
| 4607 | `EEID_COMBINE_FILES` | [合并文件命令](../../cmd/tools/combine_files) |
| 4608 | `EEID_SEARCH_ALL_COMMANDS` | [快速启动命令](../../cmd/tools/search_all_commands) |
| 5120–5375 | `EEID_SELECT_CONFIG ... + 255` | [配置列表命令](../../cmd/tools/select_config) |
| 5632–5887 | `EEID_PLUG_IN1 ... + 255` | [插件列表命令](../../cmd/tools/plug_in1) |
| 8192–8447 | `EEID_TOOL1 ... + 255` | [外部工具列表命令](../../cmd/tools/tool1) |
| 8960 | `EEID_PROPERTY_MARGIN` | [常规属性命令](../../cmd/tools/property_margin) |
| 8961 | `EEID_PROPERTY_SCROLL` | [滚动属性命令](../../cmd/tools/property_scroll) |
| 8962 | `EEID_PROPERTY_FILE` | [文件属性命令](../../cmd/tools/property_file) |
| 8963 | `EEID_PROPERTY_BACKUP` | [备份属性命令](../../cmd/tools/property_backup) |
| 8964 | `EEID_PROPERTY_AUTO_SAVE` | [自动保存属性命令](../../cmd/tools/property_auto_save) |
| 8966 | `EEID_PROPERTY_KINSOKU` | [换行属性命令](../../cmd/tools/property_kinsoku) |
| 8967 | `EEID_PROPERTY_FACE` | [不换行属性命令](../../cmd/tools/property_face) |
| 8968 | `EEID_PROPERTY_HILITE` | [高亮(1)属性命令](../../cmd/tools/property_hilite) |
| 8969 | `EEID_PROPERTY_COMMENT` | [高亮(2)属性命令](../../cmd/tools/property_comment) |
| 8970 | `EEID_PROPERTY_SHOW` | [显示属性命令](../../cmd/tools/property_show) |
| 8971 | `EEID_PROPERTY_MARK` | [段落标记属性命令](../../cmd/tools/property_mark) |
| 8972 | `EEID_PROPERTY_PRINT` | [打印属性命令](../../cmd/tools/property_print) |
| 8973 | `EEID_PROPERTY_LINK` | [链接属性命令](../../cmd/tools/property_link) |
| 8974 | `EEID_PROPERTY_KEYBOARD` | [键盘属性命令](../../cmd/tools/property_keyboard) |
| 8975 | `EEID_PROPERTY_SPELL` | [拼写检查属性命令](../../cmd/tools/property_spell) |
| 8976 | `EEID_PROPERTY_OUTLINE` | [大纲属性命令](../../cmd/tools/property_outline) |
| 8977 | `EEID_PROPERTY_INDENT` | [制表符/缩进属性命令](../../cmd/tools/property_indent) |
| 8978 | `EEID_PROPERTY_FILE_NEW` | [新建文件详细信息属性命令](../../cmd/tools/property_file_new) |
| 8979 | `EEID_PROPERTY_FILE_SAVE` | [保存文件详细信息属性命令](../../cmd/tools/property_file_save) |
| 8980 | `EEID_PROPERTY_VALIDATION` | [语法检查属性命令](../../cmd/tools/property_validation) |
| 8981 | `EEID_PROPERTY_CHAR_CHECK` | [字符检查属性命令](../../cmd/tools/property_char_check) |
| 8982 | `EEID_PROPERTY_LANGUAGE_SERVER` | [语言服务器属性命令](../../cmd/tools/property_language_server) |
| 9040 | `EEID_CUSTOMIZE_FILE` | [自定义文件命令](../../cmd/tools/customize_file) |
| 9041 | `EEID_CUSTOMIZE_SEARCH` | [自定义搜索命令](../../cmd/tools/customize_search) |
| 9042 | `EEID_CUSTOMIZE_HISTORY` | [自定义历史命令](../../cmd/tools/customize_history) |
| 9043 | `EEID_CUSTOMIZE_WINDOW` | [自定义窗口命令](../../cmd/tools/customize_window) |
| 9044 | `EEID_CUSTOMIZE_TAB` | [自定义标签页命令](../../cmd/tools/customize_tab) |
| 9045 | `EEID_CUSTOMIZE_STATUS` | [自定义状态栏命令](../../cmd/tools/customize_status) |
| 9046 | `EEID_CUSTOMIZE_ADVANCED` | [自定义高级命令](../../cmd/tools/customize_advanced) |
| 9047 | `EEID_CUSTOMIZE_LANG` | [自定义语言命令](../../cmd/tools/customize_lang) |
| 9048 | `EEID_CUSTOMIZE_SHORTCUT` | [自定义快捷方式命令 {{win}}](../../cmd/tools/customize_shortcut) |
| 9049 | `EEID_CUSTOMIZE_EDIT` | [自定义编辑命令](../../cmd/tools/customize_edit) |
| 9050 | `EEID_CUSTOMIZE_MARKS` | [自定义段落标记命令](../../cmd/tools/customize_marks) |
| 9051 | `EEID_CUSTOMIZE_VIEW` | [自定义查看命令](../../cmd/tools/customize_view) |
| 9052 | `EEID_CUSTOMIZE_MOUSE` | [自定义鼠标命令](../../cmd/tools/customize_mouse) |
| 9053 | `EEID_CUSTOMIZE_SORT` | [自定义排序命令](../../cmd/tools/customize_sort) |
| 9054 | `EEID_CUSTOMIZE_OUTLINE` | [自定义大纲命令](../../cmd/tools/customize_outline) |
| 9055 | `EEID_CUSTOMIZE_SV` | [自定义 CSV 格式命令](../../cmd/tools/customize_sv) |
| 9056 | `EEID_CUSTOMIZE_FORMAT` | [自定义格式命令](../../cmd/tools/customize_format) |
| 9057 | `EEID_CUSTOMIZE_ACTIVE_STRING` | [自定义活动字符串命令](../../cmd/tools/customize_active_string) |
| 9058 | `EEID_CUSTOMIZE_RENDERING` | [自定义文本呈现命令 {{win}}](../../cmd/tools/customize_rendering) |
| 9059 | `EEID_CUSTOMIZE_WORKSPACE` | [自定义工作区命令](../../cmd/tools/customize_workspace) |
| 9060 | `EEID_CUSTOMIZE_SYNC` | [自定义同步命令](../../cmd/tools/customize_sync) |
| 9061 | `EEID_CUSTOMIZE_OPTIMIZATION` | [自定义优化命令](../../cmd/tools/customize_optimization) |
| 9062 | `EEID_CUSTOMIZE_VALIDATION` | [自定义语法检查命令](../../cmd/tools/customize_validation) |
| 9063 | `EEID_CUSTOMIZE_NOTIFICATIONS` | [自定义通知命令](../../cmd/tools/customize_notifications) |
| 9064 | `EEID_CUSTOMIZE_UPDATE` | [自定义更新命令](../../cmd/tools/customize_update) |
| 9065 | `EEID_CUSTOMIZE_URI_SCHEMES` | [自定义 URI 方案命令](../../cmd/tools/customize_uri_schemes) |
| 9066 | `EEID_CUSTOMIZE_CLIPBOARD` | [自定义剪贴板命令](../../cmd/tools/customize_clipboard) |
| 9067 | `EEID_CUSTOMIZE_LAYOUTS` | [自定义布局命令](../../cmd/tools/customize_layouts) |
| 9068 | `EEID_CUSTOMIZE_CSV_OPTIONS` | [自定义 CSV 选项命令](../../cmd/tools/customize_csv_options) |
| 9069 | `EEID_CUSTOMIZE_WEB` | [自定义网页浏览器命令](../../cmd/tools/customize_web) |
| 9070 | `EEID_CUSTOMIZE_HELP` | [自定义帮助命令](../../cmd/tools/customize_help) |
| 9072 | `EEID_CUSTOMIZE_FAVORITES` | [自定义收藏夹命令](../../cmd/tools/customize_favorites) |
| 9075 | `EEID_CUSTOMIZE_MARKDOWN` | [自定义 Markdown 命令](../../cmd/tools/customize_markdown) |
| 9076 | `EEID_CUSTOMIZE_PROXY` | [自定义网络代理命令 {{win}}](../../cmd/tools/customize_proxy) |
| 9077 | `EEID_CUSTOMIZE_TOOLBAR_OPTIONS` | [自定义工具栏选项命令](../../cmd/tools/customize_toolbar_options) |
| 9078 | `EEID_CUSTOMIZE_TOOLBAR_BUTTONS` | [自定义工具栏按钮命令](../../cmd/tools/customize_toolbar_buttons) |
| 9079 | `EEID_CUSTOMIZE_MENUS` | [自定义菜单命令](../../cmd/tools/customize_menus) |
| 9080 | `EEID_CUSTOMIZE_ENCODINGS` | [自定义文件编码命令](../../cmd/tools/customize_encodings) |
| 9081 | `EEID_CUSTOMIZE_SNIPPETS` | [自定义代码片段命令](../../cmd/tools/customize_snippets) |
| 9082 | `EEID_CUSTOMIZE_FAST_VIEW` | [自定义快速查看命令](../../cmd/tools/customize_fast_view) |

## 窗口类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3864 | `EEID_SCROLL_TOP` | [滚动至顶部命令](../../cmd/window/scroll-top) |
| 3865 | `EEID_SCROLL_BOTTOM` | [滚动至底部命令](../../cmd/window/scroll-bottom) |
| 3866 | `EEID_SCROLL_PAGE_UP` | [向上翻页命令](../../cmd/window/scroll-pageup) |
| 3867 | `EEID_SCROLL_PAGE_DOWN` | [向下翻页命令](../../cmd/window/scroll-pagedown) |
| 3868 | `EEID_SCROLL_PAGE_LEFT` | [向左翻页命令](../../cmd/window/scroll-pageleft) |
| 3869 | `EEID_SCROLL_PAGE_RIGHT` | [向右翻页命令](../../cmd/window/scroll-pageright) |
| 3870 | `EEID_SCROLL_LEFT_EDGE` | [滚动至左边缘命令](../../cmd/window/scroll_left_edge) |
| 3871 | `EEID_SCROLL_RIGHT_EDGE` | [滚动至右边缘命令](../../cmd/window/scroll_right_edge) |
| 3975 | `EEID_MINIMAP_TOGGLE` | [迷你地图命令](../../cmd/window/minimap_toggle) |
| 3976 | `EEID_MINIMAP_ZOOM_IN` | [放大迷你地图命令](../../cmd/window/minimap_zoom_in) |
| 3977 | `EEID_MINIMAP_ZOOM_OUT` | [缩小迷你地图命令](../../cmd/window/minimap_zoom_out) |
| 3978 | `EEID_MINIMAP_ENTIRE_MAP` | [显示整个地图命令](../../cmd/window/minimap_entire_map) |
| 3989 | `EEID_SCROLL_MARKS_TOGGLE` | [切换垂直滚动条上的标记命令](../../cmd/window/scroll_marks_toggle) |
| 4044 | `EEID_MINIMAP_HOVER` | [悬停时显示迷你地图命令](../../cmd/window/minimap_hover) |
| 4170 | `EEID_SCROLL_UP` | [向上滚动一行命令](../../cmd/window/scroll_up) |
| 4171 | `EEID_SCROLL_DOWN` | [向下滚动一行命令](../../cmd/window/scroll_down) |
| 4214 | `EEID_NEXT_PANE` | [下一窗格命令](../../cmd/window/next_pane) |
| 4215 | `EEID_PREV_PANE` | [上一窗格命令](../../cmd/window/prev_pane) |
| 4239 | `EEID_WINDOW_ALWAYS_TOP` | [总是置顶命令](../../cmd/window/window_always_top) |
| 4240 | `EEID_WINDOW_SPLIT` | [分割命令](../../cmd/window/window_split) |
| 4241 | `EEID_WINDOW_CASCADE` | [层叠窗口命令](../../cmd/window/window_cascade) |
| 4242 | `EEID_WINDOW_TILE_HORZ` | [水平平铺窗口命令](../../cmd/window/window_tile_horz) |
| 4243 | `EEID_WINDOW_TILE_VERT` | [垂直平铺窗口命令](../../cmd/window/window_tile_vert) |
| 4244 | `EEID_WINDOW_MINIMIZE_ALL` | [全部最小化命令](../../cmd/window/window_minimize_all) |
| 4245 | `EEID_NEXT_WINDOW` | [下一个命令](../../cmd/window/next_window) |
| 4246 | `EEID_PREV_WINDOW` | [上一个命令](../../cmd/window/prev_window) |
| 4284 | `EEID_DELETE_PANES` | [移除分割命令](../../cmd/window/window_delete_panes) |
| 4299 | `EEID_WINDOW_SPLIT_HORZ` | [水平分割命令](../../cmd/window/window_split_horz) |
| 4300 | `EEID_WINDOW_SPLIT_VERT` | [垂直分割命令](../../cmd/window/window_split_vert) |
| 4335 | `EEID_WINDOW_SPLIT_HORZ_FIX` | [水平分割并固定位置命令](../../cmd/window/window_split_horz_fix) |
| 4336 | `EEID_WINDOW_SPLIT_VERT_FIX` | [垂直分割并固定位置命令](../../cmd/window/window_split_vert_fix) |
| 4342 | `EEID_WINDOW_COMBINE` | [启用标签页命令](../../cmd/window/window_combine) |
| 4343 | `EEID_WINDOW_ALWAYS_TOP_ON` | [总是置顶 \- 开命令](../../cmd/window/window_always_top_on) |
| 4344 | `EEID_WINDOW_ALWAYS_TOP_OFF` | [总是置顶 \- 关命令](../../cmd/window/window_always_top_off) |
| 4382 | `EEID_WINDOW_MOVE_NEXT` | [移动到下一个命令](../../cmd/window/window_move_next) |
| 4383 | `EEID_WINDOW_MOVE_PREV` | [移动到上一个命令](../../cmd/window/window_move_prev) |
| 4385 | `EEID_WINDOW_SPLIT_HORZ_TOGGLE` | [切换水平分割命令](../../cmd/window/window_split_horz_toggle) |
| 4386 | `EEID_WINDOW_SPLIT_VERT_TOGGLE` | [切换垂直分割命令](../../cmd/window/window_split_vert_toggle) |
| 4387 | `EEID_GROUP_CLOSE_ALL` | [关闭当前群组命令](../../cmd/window/group_close_all) |
| 4388 | `EEID_GROUP_CLOSE_OTHERS` | [关闭该群组中所有其他的文档命令](../../cmd/window/group_close_others) |
| 4389 | `EEID_GROUP_CLOSE_LEFT` | [关闭当前群组中所有左侧的文档命令](../../cmd/window/group_close_left) |
| 4390 | `EEID_GROUP_CLOSE_RIGHT` | [关闭当前群组中所有右侧的文档命令](../../cmd/window/group_close_right) |
| 4391 | `EEID_NEW_GROUP` | [新建群组命令](../../cmd/window/new_group) |
| 4392 | `EEID_NEW_GROUP_MINIMIZE` | [新建群组并最小化命令](../../cmd/window/new_group_minimize) |
| 4393 | `EEID_NEW_GROUP_CASCADE` | [新建层叠群组命令](../../cmd/window/new_group_cascade) |
| 4394 | `EEID_NEW_GROUP_HORZ` | [新建水平群组命令](../../cmd/window/new_group_horz) |
| 4395 | `EEID_NEW_GROUP_VERT` | [新建垂直群组命令](../../cmd/window/new_group_vert) |
| 4396 | `EEID_MOVE_PREV_GROUP` | [移动到上一个群组命令](../../cmd/window/move_prev_group) |
| 4397 | `EEID_MOVE_NEXT_GROUP` | [移动到下一个群组命令](../../cmd/window/move_next_group) |
| 4406 | `EEID_RESTORE_POS` | [还原窗口位置命令](../../cmd/window/restore_pos) |
| 4407 | `EEID_WINDOW_COMBINE_ON` | [启用标签页 \- 开命令](../../cmd/window/window_combine_on) |
| 4408 | `EEID_WINDOW_COMBINE_OFF` | [启用标签页 \- 关命令](../../cmd/window/window_combine_off) |
| 4409 | `EEID_ACTIVE_PANE` | [活动窗格命令](../../cmd/window/active_pane) |
| 4425 | `EEID_FOCUS_LEFT_BAR` | [左侧自定义分栏命令](../../cmd/window/left_custom_bar) |
| 4426 | `EEID_FOCUS_TOP_BAR` | [顶部自定义分栏命令](../../cmd/window/top_custom_bar) |
| 4427 | `EEID_FOCUS_RIGHT_BAR` | [右侧自定义分栏命令](../../cmd/window/right_custom_bar) |
| 4428 | `EEID_FOCUS_BOTTOM_BAR` | [底部自定义分栏命令](../../cmd/window/bottom_custom_bar) |
| 4474 | `EEID_WINDOW_SCROLL_LEFT` | [向左滚动命令](../../cmd/window/scroll_left) |
| 4475 | `EEID_WINDOW_SCROLL_RIGHT` | [向右滚动命令](../../cmd/window/scroll_right) |
| 4523 | `EEID_SYNC_HORZ_SCROLL_SPLIT` | [分割时同步水平滚动命令](../../cmd/window/sync_horz_scroll_split) |
| 4524 | `EEID_SYNC_VERT_SCROLL_SPLIT` | [分割时同步垂直滚动命令](../../cmd/window/sync_vert_scroll_split) |
| 4543 | `EEID_RESTORE_COMBINED_POS` | [还原标签页窗口位置命令](../../cmd/window/restore_combined_pos) |
| 4544 | `EEID_NEXT_ZORDER_DOC` | [最后访问的文档命令](../../cmd/window/next_zorder_doc) |
| 4545 | `EEID_PREV_ZORDER_DOC` | [最早访问的文档命令](../../cmd/window/prev_zorder_doc) |
| 4547 | `EEID_RIGHT_DOC` | [右边的文档命令](../../cmd/window/right_doc) |
| 4548 | `EEID_LEFT_DOC` | [左边的文档命令](../../cmd/window/left_doc) |
| 4552 | `EEID_NEXT_PANE_OR_BAR` | [下一窗格或自定义分栏命令](../../cmd/window/next_pane_or_bar) |
| 4553 | `EEID_PREV_PANE_OR_BAR` | [上一窗格或自定义分栏命令](../../cmd/window/prev_pane_or_bar) |
| 5376–5631 | `EEID_WINDOW_MENU ... + 255` | [文档列表命令](../../cmd/window/window_menu) |
| 23284 | `EEID_PANE_MENU` | [自定义分栏选项命令](../../cmd/window/pane_menu) |

## AI 类别（ChatAI 插件）

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 8983 | `EEID_PROPERTY_AI_ASSIST` | [AI 辅助属性命令](../../cmd/ai/property_ai_assist) |
| 9071 | `EEID_CUSTOMIZE_AI` | [自定义 AI 选项命令](../../cmd/ai/customize_ai) |
| 9073 | `EEID_CUSTOMIZE_AI_LIST` | [自定义 AI 提示命令](../../cmd/ai/customize_ai_list) |
| 23252 | `EEID_NEW_PROMPT` | [新提示命令](../../cmd/ai/new_prompt) |
| 23253 | `EEID_SHOW_AI_BAR` | [AI 工具栏命令](../../cmd/ai/show_ai_bar) |
| 23254 | `EEID_VIEW_CHAT_AI` | [与 AI 聊天命令](../../cmd/ai/view_chat_ai) |
| 23288 | `EEID_AI_ASSISTED_WRITING` | [AI 辅助写作命令](../../cmd/ai/ai_assisted_writing) |
| 29184–30207 | `EEID_AI_ITEM1 ... + 1023` | [AI 提示命令](../../cmd/ai/ai_item1) |

## 帮助类别

| 编号 | 常数 | 命令 |
| ---: | --- | --- |
| 3844 | `EEID_HELP_DOWNGRADE` | [降级命令](../../cmd/help/downgrade) |
| 3845 | `EEID_HELP_UPGRADE` | [升级命令](../../cmd/help/upgrade) |
| 3932 | `EEID_HELP_INTERNET` | [在线帮助命令 {{win}}](../../cmd/help/help_internet) |
| 3933 | `EEID_HELP_LOCAL` | [本地帮助命令 {{win}}](../../cmd/help/help_local) |
| 4058 | `EEID_SEND_FEEDBACK` | [发送反馈命令](../../cmd/help/send_feedback) |
| 4059 | `EEID_WRITE_REVIEW` | [撰写评价命令](../../cmd/help/write_review) |
| 4247 | `EEID_HELP_FINDER` | [搜索帮助主题命令](../../cmd/help/help_finder) |
| 4248 | `EEID_HELP_REGIST` | [如何购买命令](../../cmd/help/help_regist) |
| 4249 | `EEID_WEB_HOME` | [打开 EmEditor 主页命令](../../cmd/help/web_home) |
| 4250 | `EEID_APP_ABOUT` | [关于 EmEditor 命令](../../cmd/help/app_about) |
| 4298 | `EEID_KEYBOARD_MAP` | [键盘布局命令](../../cmd/help/keyboard_map) |
| 4481 | `EEID_CHECK_UPDATES` | [检查更新命令](../../cmd/help/check_updates) |
| 4482 | `EEID_CUSTOMIZE_UPDATE_CHECKER` | [自定义更新检查器命令](../../cmd/help/customize_update_checker) |
| 23249 | `EEID_HELP_REGISTRATION_INFO` | [注册信息命令](../../cmd/help/registration_info) |
