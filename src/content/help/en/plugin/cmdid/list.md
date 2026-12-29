# List of Command IDs

This page lists the IDs of all commands. To find a command, press CTRL+F in your browser. To run a command, use [Editor\_ExecCommand](../macro/editor_execcommand) in a plug-in, or [ExecuteCommandByID](../../macro/editor/editor_executecommandbyid) in a macro.

If a line contains two numbers, the command is a list with several items, for example the recent files. Add 0 for the first item, 1 for the second item, and so on.

## File category

| Number | Constant | Command |
| ---: | --- | --- |
| 3843 | `EEID_FILE_SAVE_ALL_AS` | [Save All with Encoding command](../../cmd/file/file_save_all_as) |
| 3924 | `EEID_WORKSPACE_OPEN` | [Open Workspace command](../../cmd/file/workspace_open) |
| 3925 | `EEID_WORKSPACE_SAVE_AS` | [Save Workspace As command](../../cmd/file/workspace_save_as) |
| 3926 | `EEID_WORKSPACE_SAVE_CURRENT` | [Save Workspace command](../../cmd/file/workspace_save_current) |
| 3934 | `EEID_SAVE_CLOSE_DESKTOP` | [Save and Close All (Current Desktop Only) command](../../cmd/file/save_close_desktop) |
| 3935 | `EEID_CLOSE_DESKTOP` | [Close All (Current Desktop Only) command](../../cmd/file/close_desktop) |
| 3936 | `EEID_QUIT_DESKTOP` | [Close All without Saving (Current Desktop Only) command](../../cmd/file/quit_desktop) |
| 3937 | `EEID_SAVE_WORKSPACE_CLOSE_DESKTOP` | [Save Workspace, Save, and Close All (Current Desktop Only) command](../../cmd/file/save_workspace_close_desktop) |
| 3938 | `EEID_SAVE_WORKSPACE_QUIT_DESKTOP` | [Save Workspace and Close All (Current Desktop Only) command](../../cmd/file/save_workspace_quit_desktop) |
| 4051 | `EEID_ADVANCED_OPEN` | [Advanced Open command](../../cmd/file/advanced_open) |
| 4096 | `EEID_FILE_NEW` | [New Text command](../../cmd/file/file_new) |
| 4097 | `EEID_FILE_OPEN` | [Open command](../../cmd/file/file_open) |
| 4098 | `EEID_FILE_CLOSE_OPEN` | [Close and Open command](../../cmd/file/file_close_open) |
| 4099 | `EEID_FILE_SAVE` | [Save command](../../cmd/file/file_save) |
| 4100 | `EEID_FILE_SAVE_AS` | [Save As command](../../cmd/file/file_save_as) |
| 4101 | `EEID_FILE_SAVE_ALL` | [Save All command](../../cmd/file/file_save_all) |
| 4102 | `EEID_FILE_SAVE_ANSI` | [Save as System Default Encoding command](../../cmd/file/file_save_ansi) |
| 4103 | `EEID_FILE_SAVE_JIS` | [Save as Japanese JIS command](../../cmd/file/file_save_jis) |
| 4104 | `EEID_FILE_SAVE_EUC` | [Save as Japanese EUC command](../../cmd/file/file_save_euc) |
| 4105 | `EEID_SAVE_AS_CRLF` | [Save Newline Characters as CR+LF command](../../cmd/file/save_as_crlf) |
| 4106 | `EEID_SAVE_AS_CR` | [Save Newline Characters as CR Only command](../../cmd/file/save_as_cr) |
| 4107 | `EEID_SAVE_AS_LF` | [Save Newline Characters as LF Only command](../../cmd/file/save_as_lf) |
| 4109 | `EEID_FILE_RELOAD` | [Reload as Same Encoding command](../../cmd/file/file_reload) |
| 4110 | `EEID_FILE_RELOAD_ANSI` | [Reload as System Default Encoding command](../../cmd/file/file_reload_ansi) |
| 4111 | `EEID_FILE_RELOAD_JIS` | [Reload as Japanese JIS command](../../cmd/file/file_reload_jis) |
| 4112 | `EEID_FILE_RELOAD_EUC` | [Reload as Japanese EUC command](../../cmd/file/file_reload_euc) |
| 4114 | `EEID_FILE_PRINT` | [Print command](../../cmd/file/file_print) |
| 4115 | `EEID_FILE_PRINT_DIRECT` | [Print Now command](../../cmd/file/file_print_direct) |
| 4116 | `EEID_FILE_SAVE_EXIT` | [Save and Close command](../../cmd/file/file_save_exit) |
| 4117 | `EEID_APP_EXIT` | [Close command](../../cmd/file/app_exit) |
| 4118 | `EEID_SAVE_EXIT_ALL` | [Save and Close All command](../../cmd/file/save_exit_all) |
| 4119 | `EEID_EXIT_ALL` | [Close All command](../../cmd/file/exit_all) |
| 4120 | `EEID_APP_QUIT` | [Close without Saving command](../../cmd/file/app_quit) |
| 4121 | `EEID_NEW_TRAY_ICON` | [Display Tray Icon command {{win}}](../../cmd/file/new_tray_icon) |
| 4123 | `EEID_FILE_NEW_PASTE` | [New and Paste command](../../cmd/file/file_new_paste) |
| 4252 | `EEID_FILE_SAVE_RENAME` | [Rename command](../../cmd/file/file_save_rename) |
| 4254 | `EEID_FILE_SAVE_UNICODE` | [Save as UTF-16LE command](../../cmd/file/file_save_unicode) |
| 4255 | `EEID_FILE_SAVE_UTF8` | [Save as UTF-8 command](../../cmd/file/file_save_utf8) |
| 4256 | `EEID_FILE_SAVE_UTF7` | [Save as UTF-7 command](../../cmd/file/file_save_utf7) |
| 4257 | `EEID_FILE_RELOAD_UNICODE` | [Reload as UTF-16LE command](../../cmd/file/file_reload_unicode) |
| 4258 | `EEID_FILE_RELOAD_UTF8` | [Reload as UTF-8 command](../../cmd/file/file_reload_utf8) |
| 4259 | `EEID_FILE_RELOAD_UTF7` | [Reload as UTF-7 command](../../cmd/file/file_reload_utf7) |
| 4260 | `EEID_FILE_SAVE_UNICODE_BIGENDIAN` | [Save as UTF-16BE command](../../cmd/file/file_save_unicode_bigendian) |
| 4261 | `EEID_FILE_RELOAD_UNICODE_BIGENDIAN` | [Reload as UTF-16BE command](../../cmd/file/file_reload_unicode_bigendian) |
| 4263 | `EEID_FILE_RELOAD_932` | [Reload as Japanese Shift JIS command](../../cmd/file/file_reload_932) |
| 4265 | `EEID_FILE_SAVE_932` | [Save as Japanese Shift JIS command](../../cmd/file/file_save_932) |
| 4271 | `EEID_NEW_PASTE_PREFIX` | [New and Paste in Quotes command](../../cmd/file/file_new_paste_prefix) |
| 4272 | `EEID_NEW_PASTE_PREFIX_RETURN` | [New File, Paste in Quotes and Newline Characters command](../../cmd/file/file_new_paste_prefix_return) |
| 4279 | `EEID_FILE_RELOAD_DETECT_ALL` | [Reload Detect All command](../../cmd/file/file_reload_detect_all) |
| 4281 | `EEID_NEW_CONFIG_POPUP` | [New (Pop-up Menu) command](../../cmd/file/new_config_popup) |
| 4283 | `EEID_RELOAD_POPUP` | [Reload (Pop-up Menu) command](../../cmd/file/reload_popup) |
| 4286 | `EEID_PRINT_PREVIEW` | [Print Preview command](../../cmd/file/print_preview) |
| 4326 | `EEID_COPY_FILE_PATH` | [Copy as Path command](../../cmd/file/copy_file_path) |
| 4327 | `EEID_COPY_FILE_DIR` | [Copy as Folder Path command](../../cmd/file/copy_file_dir) |
| 4329 | `EEID_LOAD_WORKSPACE` | [Restore Default Workspace command](../../cmd/file/load_workspace) |
| 4330 | `EEID_SAVE_WORKSPACE` | [Save Default Workspace command](../../cmd/file/save_workspace) |
| 4331 | `EEID_SAVE_WORKSPACE_EXIT_ALL` | [Save Workspace, Save, and Close All command](../../cmd/file/save_workspace_exit_all) |
| 4332 | `EEID_SAVE_WORKSPACE_QUIT_ALL` | [Save Workspace and Close All command](../../cmd/file/save_workspace_quit_all) |
| 4363 | `EEID_QUIT_ALL` | [Close All without Saving command](../../cmd/file/quit_all) |
| 4384 | `EEID_CLOSE_ALL_OTHERS` | [Close All Others command](../../cmd/file/close_all_others) |
| 4438 | `EEID_FILE_RELOAD_BINARY` | [Reload as Binary (ASCII View) command](../../cmd/file/file_reload_binary) |
| 4439 | `EEID_FILE_RELOAD_HEX` | [Reload as Binary (Hexadecimal View) command](../../cmd/file/file_reload_hex) |
| 4440 | `EEID_FILE_SAVE_BINARY` | [Save as Binary (ASCII View) command](../../cmd/file/file_save_binary) |
| 4441 | `EEID_FILE_SAVE_HEX` | [Save as Binary (Hexadecimal View) command](../../cmd/file/file_save_hex) |
| 4450 | `EEID_ERASE_WORKSPACE` | [Erase Default Workspace command](../../cmd/file/erase_workspace) |
| 4483 | `EEID_SAVE_UTF16LE_SIGN` | [Save as UTF-16LE with Signature command](../../cmd/file/save_utf16le_sign) |
| 4484 | `EEID_SAVE_UTF16LE_NOSIGN` | [Save as UTF-16LE without Signature command](../../cmd/file/save_utf16le_nosign) |
| 4485 | `EEID_SAVE_UTF16BE_SIGN` | [Save as UTF-16BE with Signature command](../../cmd/file/save_utf16be_sign) |
| 4486 | `EEID_SAVE_UTF16BE_NOSIGN` | [Save as UTF-16BE without Signature command](../../cmd/file/save_utf16be_nosign) |
| 4487 | `EEID_SAVE_UTF8_SIGN` | [Save as UTF-8 with Signature command](../../cmd/file/save_utf8_sign) |
| 4488 | `EEID_SAVE_UTF8_NOSIGN` | [Save as UTF-8 without Signature command](../../cmd/file/save_utf8_nosign) |
| 4583 | `EEID_MOST_RECENT_CLOSED_FILE` | [Most Recently Closed File command](../../cmd/file/most_recent_closed_file) |
| 4609–4672 | `EEID_FILE_MRU_FILE1 ... + 63` | [List of Recent Documents command](../../cmd/file/file_mru_file1) |
| 4800–4863 | `EEID_RECENT_CLOSED_FILE1 ... + 63` | [Recently Closed Files command](../../cmd/file/recent_closed_file1) |
| 4992–5055 | `EEID_FILE_MRU_FOLDER1 ... + 63` | [List of Recent Folders command](../../cmd/file/file_mru_folder1) |
| 6656–6911 | `EEID_FILE_RELOAD_DEFINED ... + 255` | [List of Encodings to Reload command](../../cmd/file/file_reload_defined) |
| 7168–7423 | `EEID_FILE_NEW_CONFIG ... + 255` | [List of New Configurations command](../../cmd/file/file_new_config) |
| 7680–7935 | `EEID_FILE_SAVE_DEFINED ... + 255` | [List of Encodings to Save command](../../cmd/file/file_save_defined) |
| 22784–22847 | `EEID_WORKSPACE_RECENT_FILE1 ... + 63` | [Recent Workspace command](../../cmd/file/workspace_recent_file1) |
| 23246 | `EEID_CLOSE_TAB` | [Close Tab command](../../cmd/file/close_tab) |
| 23250 | `EEID_ADD_TO_FAVORITES` | [Add to Favorites command](../../cmd/file/add_to_favorites) |
| 23279 | `EEID_FILE_VERIFY` | [Verify command](../../cmd/file/file_verify) |
| 23291 | `EEID_FAST_VIEW_SAVE_DIFF` | [Save Diff command](../../cmd/file/fast_view_save_diff) |
| 23292 | `EEID_FAST_VIEW_LOAD_DIFF` | [Load Diff command](../../cmd/file/fast_view_load_diff) |
| 23293 | `EEID_FAST_VIEW_DISCARD_DIFF` | [Discard Diff command](../../cmd/file/fast_view_discard_diff) |
| 28928 | `EEID_FAVORITE_FILE1` | [Favorite Files to Open command](../../cmd/file/favorite_file1) |

## Edit category

| Number | Constant | Command |
| ---: | --- | --- |
| 3846 | `EEID_REPEAT_LAST_COMMAND` | [Repeat Last Command command](../../cmd/edit/repeat_last_command) |
| 3848 | `EEID_SELECT_BEGIN_LINES` | [Select Beginning of Lines command](../../cmd/edit/select_begin_lines) |
| 3849 | `EEID_SELECT_END_LINES` | [Select Ending of Lines command](../../cmd/edit/select_end_lines) |
| 3850 | `EEID_SWITCH_START_END_SELECT` | [Switch Starting Point and Ending Point command](../../cmd/edit/switch_start_end_select) |
| 3858 | `EEID_MOVE_LINE_UP` | [Move Line Up command](../../cmd/edit/move_line_up) |
| 3859 | `EEID_MOVE_LINE_DOWN` | [Move Line Down command](../../cmd/edit/move_line_down) |
| 3879 | `EEID_OUTLINE_SYNC_BAR_TO_GUIDE` | [Synchronize Outline Bar and Outline Guide command](../../cmd/edit/outline_sync_bar_to_guide) |
| 3889 | `EEID_VERTICAL_SELECTION` | [Vertical Selection command](../../cmd/edit/vertical_selection) |
| 3929 | `EEID_FILTER_WORD` | [Filter with Selection or Word at the Cursor command](../../cmd/edit/filter_word) |
| 3947 | `EEID_CLEAR_VISIT_HISTORY` | [Clear Visited Link History command](../../cmd/edit/clear_visit_history) |
| 3961 | `EEID_DELETE_COMPLETE` | [Delete Completely command](../../cmd/edit/delete_complete) |
| 3962 | `EEID_DELETE_COLUMN` | [Delete Columns command](../../cmd/edit/delete_column) |
| 3963 | `EEID_CUT_COLUMN` | [Cut Columns command](../../cmd/edit/cut_column) |
| 3964 | `EEID_COPY_COLUMN` | [Copy Columns command](../../cmd/edit/copy_column) |
| 3974 | `EEID_FILTER_OUT_WORD` | [Filter Out command](../../cmd/edit/filter_out_word) |
| 3979 | `EEID_AUTO_COPY` | [Auto Copy command](../../cmd/edit/auto_copy) |
| 3980 | `EEID_UNDO_ALL` | [Undo All command](../../cmd/edit/undo_all) |
| 3981 | `EEID_REDO_ALL` | [Redo All command](../../cmd/edit/redo_all) |
| 3982 | `EEID_UNDO_HISTORY` | [Undo/Redo History command](../../cmd/edit/undo_history) |
| 3983 | `EEID_FILTER_COLUMN` | [Filter in Column command](../../cmd/edit/filter_column) |
| 3990 | `EEID_CSV_VALIDATE` | [Syntax Check command](../../cmd/edit/csv_validate) |
| 3994 | `EEID_MOVE_COLUMN_RIGHT` | [Move Column Right command](../../cmd/edit/move_column_right) |
| 3995 | `EEID_MOVE_COLUMN_LEFT` | [Move Column Left command](../../cmd/edit/move_column_left) |
| 4012 | `EEID_FILTER_OUT_COLUMN` | [Filter Out in Column command](../../cmd/edit/filter_out_column) |
| 4025 | `EEID_BOX_EXTEND_RIGHT` | [Char Right Extend (Vertical Mode) command](../../cmd/edit/box_extend_right) |
| 4026 | `EEID_BOX_EXTEND_LEFT` | [Char Left Extend (Vertical Mode) command](../../cmd/edit/box_extend_left) |
| 4027 | `EEID_BOX_EXTEND_UP` | [Line Up Extend (Vertical Mode) command](../../cmd/edit/box_extend_up) |
| 4028 | `EEID_BOX_EXTEND_DOWN` | [Line Down Extend (Vertical Mode) command](../../cmd/edit/box_extend_down) |
| 4030 | `EEID_CANCEL_TOP_SEL` | [Deselect Top Selection from Multiple Selections command](../../cmd/edit/cancel_top_sel) |
| 4031 | `EEID_CANCEL_BOTTOM_SEL` | [Deselect Bottom Selection from Multiple Selections command](../../cmd/edit/cancel_bottom_sel) |
| 4045 | `EEID_CLIPBOARD_HISTORY` | [Show Clipboard History command](../../cmd/edit/clipboard_history) |
| 4063 | `EEID_CLEAR_UNDO_REDO_HISTORY` | [Clear All Undo/Redo History command](../../cmd/edit/clear_undo_redo_history) |
| 4065 | `EEID_INVERT_SELECTION` | [Invert Selection command](../../cmd/edit/invert_selection) |
| 4071 | `EEID_PASTE_HTML` | [Paste as HTML command](../../cmd/edit/paste_html) |
| 4075 | `EEID_REPEAT_STEPS` | [Repeat Steps command](../../cmd/edit/repeat_steps) |
| 4113 | `EEID_READ_ONLY` | [Read-Only command](../../cmd/edit/read_only) |
| 4124 | `EEID_EDIT_UNDO` | [Undo command](../../cmd/edit/edit_undo) |
| 4125 | `EEID_EDIT_REDO` | [Redo command](../../cmd/edit/edit_redo) |
| 4126 | `EEID_EDIT_CUT` | [Cut command](../../cmd/edit/edit_cut) |
| 4127 | `EEID_EDIT_COPY` | [Copy command](../../cmd/edit/edit_copy) |
| 4128 | `EEID_EDIT_COPY_DESELECT` | [Copy and Deselect command](../../cmd/edit/edit_copy_deselect) |
| 4129 | `EEID_EDIT_PASTE` | [Paste command](../../cmd/edit/edit_paste) |
| 4130 | `EEID_EDIT_COPY_PREFIX` | [Copy in Quotes command](../../cmd/edit/edit_copy_prefix) |
| 4131 | `EEID_EDIT_COPY_PREFIX_DESELECT` | [Copy in Quotes and Deselect command](../../cmd/edit/edit_copy_prefix_deselect) |
| 4132 | `EEID_PASTE_PREFIX` | [Paste in Quotes command](../../cmd/edit/paste_prefix) |
| 4133 | `EEID_PASTE_RETURN` | [Paste with Newline Characters command](../../cmd/edit/paste_return) |
| 4134 | `EEID_PASTE_PREFIX_RETURN` | [Paste in Quotes and Newline Characters command](../../cmd/edit/paste_prefix_return) |
| 4135 | `EEID_DELETE` | [Delete command](../../cmd/edit/delete) |
| 4136 | `EEID_EDIT_SELECT_ALL` | [Select All command](../../cmd/edit/edit_select_all) |
| 4139 | `EEID_JUMP` | [Jump command](../../cmd/edit/jump) |
| 4140 | `EEID_EDIT_COPY_LINK` | [Copy Link command](../../cmd/edit/edit_copy_link) |
| 4141 | `EEID_LINK_OPEN` | [Open Link command](../../cmd/edit/link_open) |
| 4147 | `EEID_TAG_JUMP` | [Tag Jump command](../../cmd/edit/tag_jump) |
| 4148 | `EEID_CONVERT` | [Half-Width/Full-Width Conversion command](../../cmd/edit/convert) |
| 4153 | `EEID_SELECT_CHAR` | [Select Character command](../../cmd/edit/select_char) |
| 4154 | `EEID_SELECT_LINE` | [Select Line command](../../cmd/edit/select_line) |
| 4155 | `EEID_SELECT_BOX` | [Select Vertically command](../../cmd/edit/select_box) |
| 4156 | `EEID_RIGHT` | [Char Right command](../../cmd/edit/right) |
| 4157 | `EEID_LEFT` | [Char Left command](../../cmd/edit/left) |
| 4158 | `EEID_RIGHT_WORD` | [Word Right command](../../cmd/edit/right_word) |
| 4159 | `EEID_LEFT_WORD` | [Word Left command](../../cmd/edit/left_word) |
| 4160 | `EEID_UP` | [Line Up command](../../cmd/edit/up) |
| 4161 | `EEID_DOWN` | [Line Down command](../../cmd/edit/down) |
| 4162 | `EEID_PAGEUP` | [Page Up command](../../cmd/edit/pageup) |
| 4163 | `EEID_PAGEDOWN` | [Page Down command](../../cmd/edit/pagedown) |
| 4164 | `EEID_HOME` | [Home command](../../cmd/edit/home) |
| 4165 | `EEID_LOGICAL_HOME` | [Logical Home command](../../cmd/edit/logical_home) |
| 4166 | `EEID_END` | [End command](../../cmd/edit/end) |
| 4167 | `EEID_LOGICAL_END` | [Logical End command](../../cmd/edit/logical_end) |
| 4168 | `EEID_TOP` | [Top command](../../cmd/edit/top) |
| 4169 | `EEID_BOTTOM` | [Bottom command](../../cmd/edit/bottom) |
| 4172 | `EEID_SHIFT_RIGHT` | [Char Right Extend command](../../cmd/edit/shift_right) |
| 4173 | `EEID_SHIFT_LEFT` | [Char Left Extend command](../../cmd/edit/shift_left) |
| 4174 | `EEID_SHIFT_RIGHT_WORD` | [Word Right Extend command](../../cmd/edit/shift_right_word) |
| 4175 | `EEID_SHIFT_LEFT_WORD` | [Word Left Extend command](../../cmd/edit/shift_left_word) |
| 4176 | `EEID_SHIFT_UP` | [Line Up Extend command](../../cmd/edit/shift_up) |
| 4177 | `EEID_SHIFT_DOWN` | [Line Down Extend command](../../cmd/edit/shift_down) |
| 4178 | `EEID_SHIFT_PAGEUP` | [Page Up Extend command](../../cmd/edit/shift_pageup) |
| 4179 | `EEID_SHIFT_PAGEDOWN` | [Page Down Extend command](../../cmd/edit/shift_pagedown) |
| 4180 | `EEID_SHIFT_HOME` | [Home Extend command](../../cmd/edit/shift_home) |
| 4181 | `EEID_SHIFT_LOGICAL_HOME` | [Logical Home Extend command](../../cmd/edit/shift_logical_home) |
| 4182 | `EEID_SHIFT_END` | [End Extend command](../../cmd/edit/shift_end) |
| 4183 | `EEID_SHIFT_LOGICAL_END` | [Logical End Extend command](../../cmd/edit/shift_logical_end) |
| 4184 | `EEID_SHIFT_TOP` | [Top Extend command](../../cmd/edit/shift_top) |
| 4185 | `EEID_SHIFT_BOTTOM` | [Bottom Extend command](../../cmd/edit/shift_bottom) |
| 4186 | `EEID_BACK` | [Delete Left Character command](../../cmd/edit/back) |
| 4187 | `EEID_ESCAPE` | [Cancel command](../../cmd/edit/escape) |
| 4188 | `EEID_TAB` | [Tab or Increase Line Indent command](../../cmd/edit/tab) |
| 4189 | `EEID_SHIFT_TAB` | [Tab Left or Decrease Line Indent command](../../cmd/edit/shift_tab) |
| 4190 | `EEID_DELETE_LINE` | [Delete Lines command](../../cmd/edit/delete_line) |
| 4191 | `EEID_DELETE_RIGHT_LINE` | [Delete Right Line command](../../cmd/edit/delete_right_line) |
| 4192 | `EEID_EDIT_COPY_LINE` | [Copy Lines command](../../cmd/edit/edit_copy_line) |
| 4193 | `EEID_EDIT_CUT_LINE` | [Cut Lines command](../../cmd/edit/edit_cut_line) |
| 4194 | `EEID_DELETE_WORD` | [Delete Word command](../../cmd/edit/delete_word) |
| 4198 | `EEID_TOGGLE_IME` | [Toggle IME command {{win}}](../../cmd/edit/toggle_ime) |
| 4251 | `EEID_SELECT_WORD` | [Select Word command](../../cmd/edit/select_word) |
| 4253 | `EEID_TAB_TO_SPACE` | [Untabify Document command](../../cmd/edit/tab_to_space) |
| 4262 | `EEID_EDIT_PASTE_ANSI` | [Paste as System Default Encoding command](../../cmd/edit/edit_paste_ansi) |
| 4268 | `EEID_NEXT_LOGICAL_LINE` | [Next Logical Line command](../../cmd/edit/next_logical_line) |
| 4269 | `EEID_PREV_LOGICAL_LINE` | [Previous Logical Line command](../../cmd/edit/prev_logical_line) |
| 4275 | `EEID_DELETE_RIGHT_WORD` | [Delete Right Word command](../../cmd/edit/delete_right_word) |
| 4276 | `EEID_NEXT_PAREN` | [Find Matching Parenthesis/Bracket command](../../cmd/edit/next_paren) |
| 4277 | `EEID_SHIFT_NEXT_PAREN` | [Matching Parenthesis/Bracket Extend command](../../cmd/edit/shift_next_paren) |
| 4278 | `EEID_TRIM_RIGHT` | [Delete Spaces at End of Lines command](../../cmd/edit/trim_right) |
| 4280 | `EEID_DELETE_LEFT_WORD` | [Delete Left Word command](../../cmd/edit/delete_left_word) |
| 4292 | `EEID_WINDOW_TOP` | [Window Top command](../../cmd/edit/window_top) |
| 4293 | `EEID_WINDOW_BOTTOM` | [Window Bottom command](../../cmd/edit/window_bottom) |
| 4294 | `EEID_WINDOW_RIGHT` | [Window Right command](../../cmd/edit/window_right) |
| 4295 | `EEID_WINDOW_LEFT` | [Window Left command](../../cmd/edit/window_left) |
| 4296 | `EEID_HOME_TEXT` | [Home or Start of Text command](../../cmd/edit/home_text) |
| 4297 | `EEID_SHIFT_HOME_TEXT` | [Home or Start of Text Extend command](../../cmd/edit/shift_home_text) |
| 4302 | `EEID_DELETE_LEFT_LINE` | [Delete Left Line command](../../cmd/edit/delete_left_line) |
| 4333 | `EEID_LOGICAL_HOME_TEXT` | [Logical Home or Start of Text command](../../cmd/edit/logical_home_text) |
| 4334 | `EEID_SHIFT_LOGICAL_HOME_TEXT` | [Logical Home or Start of Text Extend command](../../cmd/edit/shift_logical_home_text) |
| 4345 | `EEID_MOVE_LAST_EDIT` | [Move to Last Edited Position command](../../cmd/edit/move_last_edit) |
| 4355 | `EEID_SPACE_TO_TAB` | [Tabify Document command](../../cmd/edit/space_to_tab) |
| 4410 | `EEID_OUTLINE_COLLAPSE_ALL` | [Collapse All command](../../cmd/edit/outline_collapse_all) |
| 4411 | `EEID_OUTLINE_EXPAND_ALL` | [Expand All command](../../cmd/edit/outline_expand_all) |
| 4412 | `EEID_OUTLINE_TOGGLE_LINE` | [Expand/Collapse Line command](../../cmd/edit/outline_toggle_line) |
| 4413 | `EEID_OUTLINE_COLLAPSE_LINE` | [Collapse Line command](../../cmd/edit/outline_collapse_line) |
| 4414 | `EEID_OUTLINE_EXPAND_LINE` | [Expand Line command](../../cmd/edit/outline_expand_line) |
| 4415 | `EEID_OUTLINE_NEXT_NODE` | [Next Node command](../../cmd/edit/outline_next_node) |
| 4416 | `EEID_OUTLINE_PREV_NODE` | [Previous Node command](../../cmd/edit/outline_prev_node) |
| 4417 | `EEID_SHIFT_NEXT_NODE` | [Next Node Extend command](../../cmd/edit/shift_next_node) |
| 4418 | `EEID_SHIFT_PREV_NODE` | [Previous Node Extend command](../../cmd/edit/shift_prev_node) |
| 4419 | `EEID_RESTORE_DELETED` | [Restore Deleted String command](../../cmd/edit/restore_deleted) |
| 4437 | `EEID_SELECT_LOGICAL_LINE` | [Select Logical Line command](../../cmd/edit/select_logical_line) |
| 4442 | `EEID_JUMP_NEXT` | [Jump Next command](../../cmd/edit/jump_next) |
| 4443 | `EEID_JUMP_PREV` | [Jump Previous command](../../cmd/edit/jump_prev) |
| 4444 | `EEID_EDIT_CUT_SEL` | [Cut Selection command](../../cmd/edit/edit_cut_sel) |
| 4445 | `EEID_EDIT_COPY_SEL` | [Copy Selection command](../../cmd/edit/edit_copy_sel) |
| 4454 | `EEID_PASTE_HISTORY` | [Cycle Clipboard Ring command](../../cmd/edit/paste_history) |
| 4456 | `EEID_NARROWING_TOGGLE` | [Toggle Narrowing command](../../cmd/edit/narrowing_toggle) |
| 4457 | `EEID_NARROWING_ON` | [Set Narrowing command](../../cmd/edit/narrowing_on) |
| 4458 | `EEID_NARROWING_OFF` | [Reset Narrowing command](../../cmd/edit/narrowing_off) |
| 4473 | `EEID_VERTICAL_MODE` | [Sticky Vertical Mode command](../../cmd/edit/vertical_mode) |
| 4512 | `EEID_SPELL_TOGGLE` | [Check Spelling command](../../cmd/edit/spell_toggle) |
| 4513 | `EEID_SPELL_QUOTE` | [Check Spelling in Quoted Lines command](../../cmd/edit/spell_quote) |
| 4514 | `EEID_SPELL_SINGLE_QUOTES` | [Check Spelling in Strings Enclosed in Single Quotation Marks command](../../cmd/edit/spell_single_quotes) |
| 4515 | `EEID_SPELL_DOUBLE_QUOTES` | [Check Spelling in Strings Enclosed in Double Quotation Marks command](../../cmd/edit/spell_double_quotes) |
| 4516 | `EEID_SPELL_COMMENTS` | [Check Spelling in Comments command](../../cmd/edit/spell_comments) |
| 4517 | `EEID_SPELL_SCRIPT` | [Check Spelling in Script command](../../cmd/edit/spell_script) |
| 4518 | `EEID_SPELL_TAGS` | [Check Spelling in Tags command](../../cmd/edit/spell_tags) |
| 4519 | `EEID_SPELL_HILITE` | [Check Spelling in Highlighted Text command](../../cmd/edit/spell_hilite) |
| 4520 | `EEID_SPELL_HYPERLINK` | [Check Spelling in Hyperlinks command](../../cmd/edit/spell_hyperlink) |
| 4521 | `EEID_SPELL_REST` | [Check Spelling in Unspecified Text command](../../cmd/edit/spell_rest) |
| 4522 | `EEID_SPELL_ALL` | [Check Spelling in All command](../../cmd/edit/spell_all) |
| 4554 | `EEID_SPELL_NEXT` | [Next Misspelling command](../../cmd/edit/spell_next) |
| 4555 | `EEID_SPELL_PREV` | [Previous Misspelling command](../../cmd/edit/spell_prev) |
| 4560 | `EEID_ADD_TO_MARKERS` | [Add to Markers command](../../cmd/edit/add_to_markers) |
| 4591 | `EEID_ADD_REMOVE_MARKER` | [Add to/Remove from Markers command](../../cmd/edit/add_remove_markers) |
| 4597 | `EEID_CARET_BACK` | [Back command](../../cmd/edit/caret_back) |
| 4598 | `EEID_CARET_FORWARD` | [Forward command](../../cmd/edit/caret_forward) |
| 4601 | `EEID_NEXT_TAG` | [Find Matching Tag command](../../cmd/edit/next_tag) |
| 4602 | `EEID_SHIFT_NEXT_TAG` | [Matching Tag Extend command](../../cmd/edit/shift_next_tag) |
| 8768–8799 | `EEID_SPELL_SUGGEST ... + 31` | [Spelling Suggestion command](../../cmd/edit/spell_suggest) |
| 8832 | `EEID_OUTLINE_LEVEL_2` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8833 | `EEID_OUTLINE_LEVEL_3` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8834 | `EEID_OUTLINE_LEVEL_4` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8835 | `EEID_OUTLINE_LEVEL_5` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8836 | `EEID_OUTLINE_LEVEL_6` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8837 | `EEID_OUTLINE_LEVEL_7` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8838 | `EEID_OUTLINE_LEVEL_8` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8839 | `EEID_OUTLINE_LEVEL_9` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8840 | `EEID_OUTLINE_LEVEL_10` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8841 | `EEID_OUTLINE_LEVEL_11` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8842 | `EEID_OUTLINE_LEVEL_12` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8843 | `EEID_OUTLINE_LEVEL_13` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8844 | `EEID_OUTLINE_LEVEL_14` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8845 | `EEID_OUTLINE_LEVEL_15` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 8846 | `EEID_OUTLINE_LEVEL_16` | [Level 2 - 16 commands](../../cmd/edit/outline_level) |
| 22016–22271 | `EEID_SELECT_DICTIONARY ... + 255` | [Dictionary command](../../cmd/edit/spell_dictionary) |
| 22848–22911 | `EEID_UNDO_RECENT ... + 63` | [Undo Recent (multiple items) command](../../cmd/edit/undo_recent) |
| 22912–22975 | `EEID_REDO_RECENT ... + 63` | [Redo Recent (multiple items) command](../../cmd/edit/redo_recent) |
| 23255 | `EEID_MARKDOWN_VIEW` | [Markdown Design View command](../../cmd/edit/markdown_view) |
| 23256 | `EEID_MARKDOWN_PARAGRAPH` | [Paragraph command](../../cmd/edit/markdown_paragraph) |
| 23257 | `EEID_MARKDOWN_HEADING1` | [Heading 1 command](../../cmd/edit/markdown_heading1) |
| 23258 | `EEID_MARKDOWN_HEADING2` | [Heading 2 command](../../cmd/edit/markdown_heading2) |
| 23259 | `EEID_MARKDOWN_HEADING3` | [Heading 3 command](../../cmd/edit/markdown_heading3) |
| 23260 | `EEID_MARKDOWN_HEADING4` | [Heading 4 command](../../cmd/edit/markdown_heading4) |
| 23261 | `EEID_MARKDOWN_HEADING5` | [Heading 5 command](../../cmd/edit/markdown_heading5) |
| 23262 | `EEID_MARKDOWN_HEADING6` | [Heading 6 command](../../cmd/edit/markdown_heading6) |
| 23263 | `EEID_MARKDOWN_BLOCKQUOTE` | [Blockquote command](../../cmd/edit/markdown_blockquote) |
| 23264 | `EEID_MARKDOWN_CODEBLOCK` | [Code Block command](../../cmd/edit/markdown_codeblock) |
| 23265 | `EEID_MARKDOWN_NUMBERING` | [Numbering command](../../cmd/edit/markdown_numbering) |
| 23266 | `EEID_MARKDOWN_BULLETS` | [Bullets command](../../cmd/edit/markdown_bullets) |
| 23267 | `EEID_MARKDOWN_HR` | [Horizontal Rule command](../../cmd/edit/markdown_hr) |
| 23268 | `EEID_MARKDOWN_LINE_BREAK` | [Line Break command](../../cmd/edit/markdown_line_break) |
| 23269 | `EEID_MARKDOWN_BOLD` | [Bold command](../../cmd/edit/markdown_bold) |
| 23270 | `EEID_MARKDOWN_ITALIC` | [Italic command](../../cmd/edit/markdown_italic) |
| 23271 | `EEID_MARKDOWN_HYPERLINK` | [Hyperlink command](../../cmd/edit/markdown_hyperlink) |
| 23272 | `EEID_MARKDOWN_REMOVE_HYPERLINKS` | [Remove Hyperlinks command](../../cmd/edit/markdown_remove_hyperlinks) |
| 23273 | `EEID_MARKDOWN_TABLE` | [Table command](../../cmd/edit/markdown_table) |
| 23275 | `EEID_MARKDOWN_PREVIEW` | [Markdown/HTML Preview command](../../cmd/edit/markdown_preview) |
| 23276 | `EEID_MARKDOWN_CLEAR` | [Clear All Formatting command](../../cmd/edit/markdown_clear) |
| 23277 | `EEID_MARKDOWN_IMAGE` | [Image command](../../cmd/edit/markdown_image) |
| 23278 | `EEID_MARKDOWN_CODE` | [Code command](../../cmd/edit/markdown_code) |
| 23289 | `EEID_FAST_VIEW` | [Fast View command](../../cmd/edit/fast_view) |

## Insert category

| Number | Constant | Command |
| ---: | --- | --- |
| 3861 | `EEID_INSERT_MACRON` | [Insert Macron command](../../cmd/insert/insert_macron) |
| 3878 | `EEID_INSERT_TAB` | [Insert Tab command](../../cmd/insert/insert_tab) |
| 3992 | `EEID_AUTO_FILL` | [AutoFill/AutoRepeat command](../../cmd/insert/auto_fill) |
| 4108 | `EEID_FILE_INSERT` | [Insert command](../../cmd/insert/file_insert) |
| 4137 | `EEID_INSERT_DATE` | [Time and Date command](../../cmd/insert/insert_date) |
| 4138 | `EEID_INSERT_DATE_TIME` | [Date and Time command](../../cmd/insert/insert_date_time) |
| 4142 | `EEID_INSERT` | [Insert/Overwrite command](../../cmd/insert/insert) |
| 4145 | `EEID_INSERT_CR` | [Insert CR command](../../cmd/insert/insert_cr) |
| 4146 | `EEID_INSERT_LF` | [Insert LF command](../../cmd/insert/insert_lf) |
| 4195 | `EEID_LINE_OPEN_ABOVE` | [Insert Empty Line Above command](../../cmd/insert/line_open_above) |
| 4196 | `EEID_LINE_OPEN_BELOW` | [Insert Empty Line Below command](../../cmd/insert/line_open_below) |
| 4197 | `EEID_INSERT_CONTROL` | [Insert Special Character command](../../cmd/insert/insert_control) |
| 4274 | `EEID_INSERT_CR_LF` | [Insert CR+LF command](../../cmd/insert/insert_cr_lf) |
| 4303 | `EEID_INSERT_GRAVE` | [Insert Grave command](../../cmd/insert/insert_grave) |
| 4304 | `EEID_INSERT_ACUTE` | [Insert Acute command](../../cmd/insert/insert_acute) |
| 4305 | `EEID_INSERT_CIRCUMFLEX` | [Insert Circumflex command](../../cmd/insert/insert_circumflex) |
| 4306 | `EEID_INSERT_TILDE` | [Insert Tilde command](../../cmd/insert/insert_tilde) |
| 4307 | `EEID_INSERT_DIAERESIS` | [Insert Diaeresis command](../../cmd/insert/insert_diaeresis) |
| 4308 | `EEID_INSERT_RING_ABOVE` | [Insert Ring command](../../cmd/insert/insert_ring_above) |
| 4309 | `EEID_INSERT_LIGATURE` | [Insert Ligature command](../../cmd/insert/insert_ligature) |
| 4310 | `EEID_INSERT_CEDILLA` | [Insert Cedilla command](../../cmd/insert/insert_cedilla) |
| 4311 | `EEID_INSERT_STROKE` | [Insert Stroke command](../../cmd/insert/insert_stroke) |
| 4312 | `EEID_INSERT_INVERTED_QUESTION` | [Insert Inverted Question Mark command](../../cmd/insert/insert_inverted_question) |
| 4313 | `EEID_INSERT_INVERTED_EXCLAMATION` | [Insert Inverted Exclamation Mark command](../../cmd/insert/insert_inverted_exclamation) |
| 4314 | `EEID_INSERT_COPYRIGHT` | [Insert Copyright command](../../cmd/insert/insert_copyright) |
| 4315 | `EEID_INSERT_REGISTERED` | [Insert Registered command](../../cmd/insert/insert_registered) |
| 4316 | `EEID_INSERT_TRADEMARK` | [Insert Trademark command](../../cmd/insert/insert_trademark) |
| 4317 | `EEID_INSERT_EURO` | [Insert Euro command](../../cmd/insert/insert_euro) |
| 4328 | `EEID_DUPLICATE_LINE` | [Duplicate Line command](../../cmd/insert/duplicate_line) |
| 4369 | `EEID_INSERT_CARON` | [Insert Caron command](../../cmd/insert/insert_caron) |
| 4558 | `EEID_NUMBERING` | [Numbering command](../../cmd/insert/numbering) |
| 4864–4927 | `EEID_FILE_MRU_INSERT1 ... + 63` | [List of Recent Files to Insert command](../../cmd/insert/file_mru_insert1) |
| 23294 | `EEID_INSERT_EMOJI` | [Insert Emoji command](../../cmd/insert/insert_emoji) |
| 30208–31231 | `EEID_INSERT_SNIPPET1 ... + 1023` | [Insert Snippet command](../../cmd/insert/insert_snippet1) |

## Convert category

| Number | Constant | Command |
| ---: | --- | --- |
| 3854 | `EEID_DECODE_PERCENT` | [Percent-encoding to Unicode (Current Encoding) command](../../cmd/convert/decode_percent) |
| 3855 | `EEID_ENCODE_PERCENT` | [Unicode to Percent-encoding (Current Encoding) command](../../cmd/convert/encode_percent) |
| 3856 | `EEID_DECODE_PERCENT_UTF8` | [Percent-encoding to Unicode (UTF-8) command](../../cmd/convert/decode_percent_utf8) |
| 3857 | `EEID_ENCODE_PERCENT_UTF8` | [Unicode to Percent-encoding (UTF-8) command](../../cmd/convert/encode_percent_utf8) |
| 3939 | `EEID_DECODE_BASE64` | [Base64 to Plain Text (Current Encoding) command](../../cmd/convert/decode_base64) |
| 3940 | `EEID_ENCODE_BASE64` | [Plain Text to Base64 (Current Encoding) command](../../cmd/convert/encode_base64) |
| 3941 | `EEID_DECODE_BASE64_UTF8` | [Base64 to Plain Text (UTF-8) command](../../cmd/convert/decode_base64_utf8) |
| 3942 | `EEID_ENCODE_BASE64_UTF8` | [Plain Text to Base64 (UTF-8) command](../../cmd/convert/encode_base64_utf8) |
| 3943 | `EEID_DECODE_BASE64_BINARY` | [Base64 to Binary File command](../../cmd/convert/decode_base64_binary) |
| 3944 | `EEID_ENCODE_BASE64_BINARY` | [Binary File to Base64 command](../../cmd/convert/encode_base64_binary) |
| 4015 | `EEID_SEL_TRIM_LEFT` | [Remove Leading Spaces command](../../cmd/convert/sel_trim_left) |
| 4016 | `EEID_SEL_TRIM_RIGHT` | [Remove Trailing Spaces command](../../cmd/convert/sel_trim_right) |
| 4029 | `EEID_REMOVE_EMPTY_LINES` | [Remove Empty Lines command](../../cmd/convert/remove_empty_lines) |
| 4053 | `EEID_UNICODE_NORM_FC` | [Unicode Normalization Form C (Canonical Composition) command](../../cmd/convert/unicode_norm_fc) |
| 4054 | `EEID_UNICODE_NORM_FD` | [Unicode Normalization Form D (Canonical Decomposition) command](../../cmd/convert/unicode_norm_fd) |
| 4055 | `EEID_UNICODE_NORM_FKC` | [Unicode Normalization Form KC (Compatibility Composition) command](../../cmd/convert/unicode_norm_fkc) |
| 4056 | `EEID_UNICODE_NORM_FKD` | [Unicode Normalization Form KD (Compatibility Decomposition) command](../../cmd/convert/unicode_norm_fkd) |
| 4062 | `EEID_REMOVE_EMPTY_COLUMNS` | [Remove Empty Columns command](../../cmd/convert/remove_empty_columns) |
| 4143 | `EEID_INSERT_CR_WRAP` | [Insert Newline Characters command](../../cmd/convert/insert_cr_wrap) |
| 4144 | `EEID_DELETE_CR_WRAP` | [Remove Newline Characters command](../../cmd/convert/delete_cr_wrap) |
| 4149 | `EEID_MAKE_UPPER` | [Uppercase command](../../cmd/convert/make_upper) |
| 4150 | `EEID_MAKE_LOWER` | [Lowercase command](../../cmd/convert/make_lower) |
| 4151 | `EEID_ZEN_TO_HAN` | [Half-Width command](../../cmd/convert/zen_to_han) |
| 4152 | `EEID_HAN_TO_ZEN` | [Full-Width command](../../cmd/convert/han_to_zen) |
| 4199 | `EEID_RECONVERT` | [Reconvert command {{win}}](../../cmd/convert/reconvert) |
| 4356 | `EEID_TABIFY` | [Tabify command](../../cmd/convert/tabify) |
| 4357 | `EEID_UNTABIFY` | [Untabify command](../../cmd/convert/untabify) |
| 4358 | `EEID_INDENT` | [Increase Line Indent command](../../cmd/convert/indent) |
| 4359 | `EEID_UNINDENT` | [Decrease Line Indent command](../../cmd/convert/unindent) |
| 4371 | `EEID_EDIT_COMMENT` | [Comment command](../../cmd/convert/edit_comment) |
| 4372 | `EEID_EDIT_UNCOMMENT` | [Uncomment command](../../cmd/convert/edit_uncomment) |
| 4378 | `EEID_JOIN_LINES` | [Join Lines command](../../cmd/convert/join_lines) |
| 4379 | `EEID_SPLIT_LINES` | [Split Lines command](../../cmd/convert/split_lines) |
| 4381 | `EEID_CAPITALIZE` | [Capitalize command](../../cmd/convert/capitalize) |
| 4525 | `EEID_ENCODE_HTML_CHAR_REF` | [Unicode to HTML/XML Numeric Character Reference](../../cmd/convert/encode_html_char_ref) |
| 4526 | `EEID_DECODE_HTML_CHAR_REF` | [HTML/XML Character Reference to Unicode command](../../cmd/convert/decode_html_char_ref) |
| 4527 | `EEID_ENCODE_UCN` | [Unicode to Universal Character Names command](../../cmd/convert/encode_ucn) |
| 4528 | `EEID_DECODE_UCN` | [Universal Character Names to Unicode command](../../cmd/convert/decode_ucn) |
| 4563 | `EEID_ENCODE_HTML_CHAR_ENTITY_REF` | [Unicode to HTML Character Entity Reference](../../cmd/convert/encode_html_char_entity_ref) |
| 23244 | `EEID_FORMAT_DOCUMENT` | [Format Document command](../../cmd/convert/format_document) |
| 23245 | `EEID_FORMAT_SELECTION` | [Format Selection command {{win}}](../../cmd/convert/format_selection) |
| 23280 | `EEID_MARKDOWN_TO_HTML` | [Markdown to HTML command](../../cmd/convert/markdown_to_html) |
| 23281 | `EEID_HTML_TO_MARKDOWN` | [HTML to Markdown command](../../cmd/convert/html_to_markdown) |
| 23282 | `EEID_MARKDOWN_TO_TEXT` | [Markdown to Plain Text command](../../cmd/convert/markdown_to_text) |
| 23283 | `EEID_HTML_TO_TEXT` | [HTML to Plain Text command](../../cmd/convert/html_to_text) |

## Bookmarks category

| Number | Constant | Command |
| ---: | --- | --- |
| 3851 | `EEID_BOOKMARK_SELECT` | [Select Bookmarked Lines in This Document command](../../cmd/bookmarks/bookmark_select) |
| 3852 | `EEID_BOOKMARK_CUT` | [Cut Bookmarked Lines in This Document Command](../../cmd/bookmarks/bookmark_cut) |
| 3853 | `EEID_BOOKMARK_COPY` | [Copy Bookmarked Lines in This Document Command](../../cmd/bookmarks/bookmark_copy) |
| 3999 | `EEID_BOOKMARK_NEXT_AROUND` | [Next Bookmark in This Document (Around) command](../../cmd/bookmarks/bookmark_next_around) |
| 4000 | `EEID_BOOKMARK_PREV_AROUND` | [Previous Bookmark in This Document (Around) command](../../cmd/bookmarks/bookmark_prev_around) |
| 4320 | `EEID_BOOKMARK_TOGGLE` | [Toggle Bookmark command](../../cmd/bookmarks/bookmark_toggle) |
| 4321 | `EEID_BOOKMARK_NEXT` | [Next Bookmark in This Group command](../../cmd/bookmarks/bookmark_next) |
| 4322 | `EEID_BOOKMARK_PREV` | [Previous Bookmark in This Group command](../../cmd/bookmarks/bookmark_prev) |
| 4323 | `EEID_BOOKMARK_CLEAR` | [Clear All Bookmarks in This Document command](../../cmd/bookmarks/bookmark_clear) |
| 4351 | `EEID_BOOKMARK_NEXT_WITHIN` | [Next Bookmark in This Document command](../../cmd/bookmarks/bookmark_next_within) |
| 4352 | `EEID_BOOKMARK_PREV_WITHIN` | [Previous Bookmark in This Document command](../../cmd/bookmarks/bookmark_prev_within) |
| 4353 | `EEID_BOOKMARK_SET` | [Set Bookmark command](../../cmd/bookmarks/bookmark_set) |
| 4354 | `EEID_BOOKMARK_RESET` | [Reset Bookmark command](../../cmd/bookmarks/bookmark_reset) |
| 4588 | `EEID_BOOKMARK_INVERT` | [Invert Bookmarks in This Document command](../../cmd/bookmarks/bookmark_invert) |
| 4589 | `EEID_BOOKMARK_DELETE` | [Delete Bookmarked Lines in This Document command](../../cmd/bookmarks/bookmark_delete) |
| 4590 | `EEID_BOOKMARK_EXTRACT` | [Extract Bookmarked Lines in This Document to New File command](../../cmd/bookmarks/bookmark_extract) |
| 4592 | `EEID_BOOKMARK_GROUP_EXTRACT` | [Extract Bookmarked Lines in This Group to New File command](../../cmd/bookmarks/bookmark_group_extract) |
| 4594 | `EEID_BOOKMARK_GROUP_CLEAR` | [Clear All Bookmarks in This Group command](../../cmd/bookmarks/bookmark_group_clear) |
| 4595 | `EEID_BOOKMARK_GROUP_INVERT` | [Invert Bookmarks in This Group command](../../cmd/bookmarks/bookmark_group_invert) |
| 4596 | `EEID_BOOKMARK_GROUP_DELETE` | [Delete Bookmarked Lines in This Group command](../../cmd/bookmarks/bookmark_group_delete) |
| 23285 | `EEID_BOOKMARK_BAR` | [Bookmarks command](../../cmd/bookmarks/bookmark_bar) |

## Search category

| Number | Constant | Command |
| ---: | --- | --- |
| 3904 | `EEID_FILTERBAR_BROWSE_EXP_F` | [Browse Filter Expressions (Filter Toolbar) command](../../cmd/search/filterbar_browse_exp_f) |
| 3905 | `EEID_FILTERBAR_REFRESH` | [Refresh (Filter Toolbar) command](../../cmd/search/filterbar_refresh) |
| 3906 | `EEID_FILTERBAR_INCREMENTAL` | [Incremental Search (Filter Toolbar) command](../../cmd/search/filterbar_incremental) |
| 3907 | `EEID_FILTERBAR_CASE` | [Match Case (Filter Toolbar) command](../../cmd/search/filterbar_case) |
| 3908 | `EEID_FILTERBAR_REG_EXP` | [Use Regular Expressions (Filter Toolbar) command](../../cmd/search/filterbar_reg_exp) |
| 3909 | `EEID_FILTERBAR_ESCAPE` | [Use Escape Sequence (Filter Toolbar) command](../../cmd/search/filterbar_escape) |
| 3910 | `EEID_FILTERBAR_ONLY_WORD` | [Match Whole Word (Filter Toolbar) command](../../cmd/search/filterbar_only_word) |
| 3912 | `EEID_FOCUS_FILTER_BAR` | [Set Focus to Filter Toolbar command](../../cmd/search/focus_filter_bar) |
| 3913 | `EEID_CLOSE_FILTER_BAR` | [Close Filter Toolbar command](../../cmd/search/close_filter_bar) |
| 3914 | `EEID_FILTERBAR_ABORT` | [Abort (Filter Toolbar) command](../../cmd/search/filterbar_abort) |
| 3915 | `EEID_FILTERBAR_LIMIT` | [Block Multiline Changes (Filter Toolbar) command](../../cmd/search/filterbar_limit) |
| 3916 | `EEID_FILTERBAR_NEGATIVE` | [Negative (Filter Toolbar) command](../../cmd/search/filterbar_negative) |
| 3919 | `EEID_FILTERBAR_ADVANCED` | [Advanced Filter (Filter Toolbar) command](../../cmd/search/filterbar_advanced) |
| 3923 | `EEID_FINDBAR_ADVANCED` | [Advanced (Find Toolbar) command](../../cmd/search/findbar_advanced) |
| 3927 | `EEID_FILTERBAR_BOOKMARK` | [Bookmark All (Filter Toolbar) command](../../cmd/search/filterbar_bookmark) |
| 3928 | `EEID_FILTERBAR_EXTRACT` | [Extract All (Filter Toolbar) command](../../cmd/search/filterbar_extract) |
| 3953 | `EEID_QL_SYMBOLS` | [Search Symbols command {{win}}](../../cmd/search/ql_symbols) |
| 4004 | `EEID_FILTERBAR_BOOKMARKED_ONLY` | [Bookmarked Lines Only (Filter Toolbar) command](../../cmd/search/filterbar_bookmarked_only) |
| 4005 | `EEID_FILTERBAR_UNBOOKMARKED_ONLY` | [Unbookmarked Lines Only (Filter Toolbar) command](../../cmd/search/filterbar_unbookmarked_only) |
| 4006 | `EEID_FILTERBAR_MATCH_NL` | [Match Newline Characters (Filter Toolbar) command](../../cmd/search/filterbar_match_nl) |
| 4007 | `EEID_FILTERBAR_CR_ONLY` | [CR Only (Filter Toolbar) command](../../cmd/search/filterbar_cr_only) |
| 4008 | `EEID_FILTERBAR_LF_ONLY` | [LF Only (Filter Toolbar) command](../../cmd/search/filterbar_lf_only) |
| 4009 | `EEID_FILTERBAR_CR_LF` | [CR+LF (Filter Toolbar) command](../../cmd/search/filterbar_cr_lf) |
| 4010 | `EEID_FILTERBAR_NL_OTHERS` | [Others (Filter Toolbar) command](../../cmd/search/filterbar_nl_others) |
| 4013 | `EEID_FILTERBAR_NUMBER_RANGE` | [Use Number Range (Filter Toolbar) command](../../cmd/search/filterbar_number_range) |
| 4014 | `EEID_FINDBAR_NUMBER_RANGE` | [Use Number Range (Find Toolbar) command](../../cmd/search/findbar_number_range) |
| 4032 | `EEID_FILTERBAR_WHOLE_STRING` | [Match Whole String (Filter Toolbar) command](../../cmd/search/filterbar_whole_string) |
| 4041 | `EEID_EXTRACT_FREQUENT` | [Extract Frequent Strings command](../../cmd/search/extract_frequent) |
| 4049 | `EEID_FIND_LONGEST` | [Find Longest Line/Cell command](../../cmd/search/find_longest) |
| 4050 | `EEID_FIND_SHORTEST` | [Find Non-empty Shortest Line/Cell command](../../cmd/search/find_shortest) |
| 4064 | `EEID_FIND_EMPTY_OR_SHORTEST` | [Find Shortest Line/Cell command](../../cmd/search/find_empty_or_shortest) |
| 4070 | `EEID_FINDBAR_FIND_DLG` | [<< Find (Find Toolbar) command](../../cmd/search/findbar_find_dlg) |
| 4084 | `EEID_FILTERBAR_EXTRACT_MATCHES` | [Extract Matched Strings (Filter Toolbar) command](../../cmd/search/filterbar_extract_matches) |
| 4086 | `EEID_FILTERBAR_EXTRACT_OPTIONS` | [Extract Options (Filter Toolbar) command](../../cmd/search/filterbar_extract_options) |
| 4200 | `EEID_EDIT_FIND` | [Find command](../../cmd/search/edit_find) |
| 4201 | `EEID_EDIT_REPLACE` | [Replace command](../../cmd/search/edit_replace) |
| 4202 | `EEID_EDIT_REPEAT` | [Find Next command](../../cmd/search/edit_repeat) |
| 4203 | `EEID_EDIT_REPEAT_BACK` | [Find Previous command](../../cmd/search/edit_repeat_back) |
| 4204 | `EEID_FIND_NEXT_WORD` | [Find Next Word command](../../cmd/search/find_next_word) |
| 4205 | `EEID_FIND_PREV_WORD` | [Find Previous Word command](../../cmd/search/find_prev_word) |
| 4206 | `EEID_ERASE_FIND_HILITE` | [Clear Find Highlight command](../../cmd/search/erase_find_hilite) |
| 4207 | `EEID_GREP` | [Find in Files command](../../cmd/search/grep) |
| 4325 | `EEID_RETRIEVE_FIND_TEXT` | [Set Word to Find command](../../cmd/search/retrieve_find_text) |
| 4362 | `EEID_REPLACE_IN_FILES` | [Replace in Files command](../../cmd/search/replace_in_files) |
| 4375 | `EEID_FIND_NEXT_UNICODE` | [Find Next Warning Character/Unicode command](../../cmd/search/find_next_unicode) |
| 4376 | `EEID_FIND_PREV_UNICODE` | [Find Previous Warning Character/Unicode command](../../cmd/search/find_prev_unicode) |
| 4377 | `EEID_ERASE_UNICODE_HILITE` | [Clear Unicode Highlight command](../../cmd/search/erase_unicode_hilite) |
| 4446 | `EEID_RETRIEVE_REPLACE_TEXT` | [Set Word to Replace command](../../cmd/search/retrieve_replace_text) |
| 4447 | `EEID_REPLACE_NEXT` | [Replace Next command](../../cmd/search/replace_next) |
| 4565 | `EEID_FOCUS_FIND_BAR` | [Set Focus to Find Toolbar command](../../cmd/search/focus_find_bar) |
| 4567 | `EEID_FINDBAR_BROWSE_EXP_F` | [Browse Find Expressions (Find Toolbar) command](../../cmd/search/findbar_browse_exp_f) |
| 4568 | `EEID_FINDBAR_BROWSE_EXP_R` | [Browse Replace Expressions (Find Toolbar) command](../../cmd/search/findbar_browse_exp_r) |
| 4569 | `EEID_FINDBAR_FIND_PREV` | [Find Previous (Find Toolbar) command](../../cmd/search/findbar_find_prev) |
| 4570 | `EEID_FINDBAR_FIND_NEXT` | [Find Next (Find Toolbar) command](../../cmd/search/findbar_find_next) |
| 4571 | `EEID_FINDBAR_INCREMENTAL` | [Incremental Search (Find Toolbar) command](../../cmd/search/findbar_incremental) |
| 4572 | `EEID_FINDBAR_OPEN_DOC` | [Search All Documents in the Group (Find Toolbar) command](../../cmd/search/findbar_open_doc) |
| 4573 | `EEID_FINDBAR_CASE` | [Match Case (Find Toolbar) command](../../cmd/search/findbar_case) |
| 4574 | `EEID_FINDBAR_REG_EXP` | [Use Regular Expressions (Find Toolbar) command](../../cmd/search/findbar_reg_exp) |
| 4575 | `EEID_FINDBAR_ESCAPE` | [Use Escape Sequence (Find Toolbar) command](../../cmd/search/findbar_escape) |
| 4576 | `EEID_FINDBAR_ONLY_WORD` | [Match Whole Word (Find Toolbar) command](../../cmd/search/findbar_only_word) |
| 4577 | `EEID_FINDBAR_AROUND` | [Wrap Around (Find Toolbar) command](../../cmd/search/findbar_around) |
| 4578 | `EEID_FINDBAR_COUNT` | [Count Matches (Find Toolbar) command](../../cmd/search/findbar_count) |
| 4579 | `EEID_FINDBAR_REPLACE_DLG` | [Replace >> (Find Toolbar) command](../../cmd/search/findbar_replace_dlg) |
| 4580 | `EEID_FINDBAR_SEL_ONLY` | [In the Selection Only (Find Toolbar) command](../../cmd/search/findbar_sel_only) |
| 4581 | `EEID_FINDBAR_REPLACE_NEXT` | [Replace Next (Find Toolbar) command](../../cmd/search/findbar_replace_next) |
| 4582 | `EEID_FINDBAR_REPLACE_ALL` | [Replace All (Find Toolbar) command](../../cmd/search/findbar_replace_all) |
| 4584 | `EEID_CLOSE_FIND_BAR` | [Close Find Toolbar command](../../cmd/search/close_find_bar) |
| 4603 | `EEID_SELECT_ALL_OCCURRENCES` | [Select All Occurrences command](../../cmd/search/select_all_occurrences) |
| 4604 | `EEID_ADD_NEXT_OCCURRENCE` | [Add Next Occurrence command](../../cmd/search/add_next_occurrence) |
| 4605 | `EEID_ADD_NEXT2_OCCURRENCE` | [Add Second Next Occurrence command](../../cmd/search/add_next2_occurrence) |
| 23235 | `EEID_FILTERBAR_FUZZY` | [Fuzzy Matching (Filter Toolbar) command](../../cmd/search/filterbar_fuzzy) |
| 23236 | `EEID_FINDBAR_FUZZY` | [Fuzzy Matching (Find Toolbar) command](../../cmd/search/findbar_fuzzy) |
| 23242 | `EEID_GO_TO_DEFINITION` | [Go To Definition command {{win}}](../../cmd/search/go_to_definition) |

## View category

| Number | Constant | Command |
| ---: | --- | --- |
| 3862 | `EEID_ADD_REMOVE_GUIDE` | [Add/Remove User-Defined Guide command](../../cmd/view/add_remove_guide) |
| 3863 | `EEID_VIEW_USER_DEFINED_GUIDES` | [User-Defined Guides command](../../cmd/view/view_user_defined_guides) |
| 3872 | `EEID_OUTLINE_BAR` | [Outline Bar command](../../cmd/view/outline_bar) |
| 3873 | `EEID_OUTLINE_GUIDE` | [Outline Guide command](../../cmd/view/outline_guide) |
| 3874 | `EEID_OUTLINE_BAR_GUIDE` | [Toggle Outline Bar and Guide command](../../cmd/view/outline_bar_guide) |
| 3875 | `EEID_OUTLINE_POPUP` | [Outlining (Pop-up Menu) command](../../cmd/view/outline_popup) |
| 3876 | `EEID_RESET_FONT_SIZE` | [Reset Font Size command](../../cmd/view/reset_font_size) |
| 3877 | `EEID_SET_DEFAULT_FONT_SIZE` | [Set Current Font Size as Default command](../../cmd/view/set_default_font_size) |
| 3890 | `EEID_SHOW_SV_BAR` | [CSV Toolbar command](../../cmd/view/show_sv_bar) |
| 3911 | `EEID_SHOW_FILTER_BAR` | [Filter Toolbar command](../../cmd/view/show_filter_bar) |
| 3949 | `EEID_TOGGLE_OUTPUT_WRAP` | [Wrap by Window (Output Bar) command](../../cmd/view/toggle_output_wrap) |
| 3967 | `EEID_SHOW_CELL_BAR` | [Cell Toolbar command](../../cmd/view/show_cell_bar) |
| 3968 | `EEID_CELL_BAR_OPTIONS` | [Cell Toolbar Options (Pop-up Menu) command](../../cmd/view/cell_bar_options) |
| 3969 | `EEID_CELL_BAR_AUTO_SHOW` | [Automatically Show/Hide Cell Toolbar command](../../cmd/view/auto_show_hide_cell_bar) |
| 3970 | `EEID_CELL_BAR_AUTO_FOCUS` | [Automatically Set Focus (Cell Toolbar) command](../../cmd/view/auto_set_focus) |
| 3971 | `EEID_CELL_BAR_AUTO_HEIGHT` | [Automatically Adjust Height (Cell Toolbar) command](../../cmd/view/auto_adjust_height) |
| 3997 | `EEID_USE_DIRECT_WRITE` | [Use DirectWrite command {{win}}](../../cmd/view/use_directwrite) |
| 4011 | `EEID_CLEAR_SAVED_MARKERS` | [Clear Markers for Saved Lines command](../../cmd/view/clear_saved_markers) |
| 4038 | `EEID_TOGGLE_VALIDATION_BAR` | [Syntax Checker command](../../cmd/view/toggle_validation_bar) |
| 4040 | `EEID_VIEW_ALL_MARKS` | [All Marks command](../../cmd/view/view_all_marks) |
| 4042 | `EEID_MARKER_COUNT_MATCHES` | [Count Marker Matches command](../../cmd/view/marker_count_matches) |
| 4043 | `EEID_MARKER_CLEAR_COUNT` | [Clear Marker Match Count command](../../cmd/view/marker_clear_count) |
| 4061 | `EEID_TOGGLE_NOTIFICATIONS` | [Notification Bar command](../../cmd/view/toggle_notifications) |
| 4068 | `EEID_ALL_BASIC_TOOLBARS` | [Toggle All Basic Toolbars command](../../cmd/view/all_basic_toolbars) |
| 4069 | `EEID_ALL_SPECIAL_TOOLBARS` | [Toggle All Special Toolbars command](../../cmd/view/all_special_toolbars) |
| 4072 | `EEID_MAIN_MENU` | [Main Menu command {{win}}](../../cmd/view/main_menu) |
| 4208 | `EEID_WRAP_NONE` | [No Wrap command](../../cmd/view/wrap_none) |
| 4209 | `EEID_WRAP_BY_CHAR` | [Wrap by Characters command](../../cmd/view/wrap_by_char) |
| 4210 | `EEID_WRAP_BY_WINDOW` | [Wrap by Window command](../../cmd/view/wrap_by_window) |
| 4212 | `EEID_VIEW_STATUS_BAR` | [Status Bar command](../../cmd/view/view_status_bar) |
| 4213 | `EEID_WATCH_CHAR_CODE` | [Character Code Value command](../../cmd/view/watch_char_code) |
| 4218 | `EEID_FONT` | [Customize Font command](../../cmd/view/font) |
| 4282 | `EEID_FONT_POPUP` | [Font command](../../cmd/view/font_popup) |
| 4285 | `EEID_SHOW_PLUGINS_BAR` | [Plug-ins Toolbar command](../../cmd/view/show_plugins_bar) |
| 4318 | `EEID_WRAP_BY_PAPER` | [Wrap by Page command](../../cmd/view/wrap_by_paper) |
| 4319 | `EEID_SHOW_TOOLS_BAR` | [Tools Toolbar command](../../cmd/view/show_tools_bar) |
| 4340 | `EEID_SHOW_BAR_TITLE` | [Show Toolbar Titles command](../../cmd/view/show_bar_title) |
| 4341 | `EEID_LOCK_TOOLBARS` | [Lock Toolbars command](../../cmd/view/lock_toolbars) |
| 4370 | `EEID_VIEW_MARKS` | [Marks command](../../cmd/view/view_marks) |
| 4373 | `EEID_INCREASE_FONT_SIZE` | [Increase Font Size command](../../cmd/view/increase_font_size) |
| 4374 | `EEID_DECREASE_FONT_SIZE` | [Decrease Font Size command](../../cmd/view/decrease_font_size) |
| 4398 | `EEID_SORT_FILE_NAME` | [Arrange by Name command](../../cmd/view/sort_file_name) |
| 4399 | `EEID_SORT_TYPE` | [Arrange by Type command](../../cmd/view/sort_type) |
| 4400 | `EEID_SORT_MODIFIED` | [Arrange by Modified command](../../cmd/view/sort_modified) |
| 4401 | `EEID_SORT_ZORDER` | [Arrange by Active command](../../cmd/view/sort_zorder) |
| 4402 | `EEID_SORT_ASCENDING` | [Ascending Order command](../../cmd/view/sort_ascending) |
| 4403 | `EEID_SORT_DESCENDING` | [Descending Order command](../../cmd/view/sort_descending) |
| 4404 | `EEID_AUTO_SORT` | [Auto Arrange command](../../cmd/view/auto_sort) |
| 4420 | `EEID_VIEW_OUTPUT` | [Output Bar command](../../cmd/view/view_output) |
| 4421 | `EEID_SHOW_MACROS_BAR` | [Macros Toolbar command](../../cmd/view/show_macros_bar) |
| 4422 | `EEID_REFRESH_TOOLBARS` | [Refresh Toolbars command](../../cmd/view/refresh_toolbars) |
| 4448 | `EEID_VIEW_FUNCTION_BAR` | [Function Bar command](../../cmd/view/view_function_bar) |
| 4449 | `EEID_LARGE_FILE_BAR` | [Large File Controller command](../../cmd/view/large_file_bar) |
| 4452 | `EEID_OUTPUT_CLEAR` | [Clear Output Bar command](../../cmd/view/output_clear) |
| 4453 | `EEID_FULL_SCREEN` | [Layout 1 command](../../cmd/view/full_screen) |
| 4530 | `EEID_VIEW_LINE_NUMBERS` | [Line Numbers command](../../cmd/view/view_line_numbers) |
| 4531 | `EEID_VIEW_RULER` | [Ruler command](../../cmd/view/view_ruler) |
| 4532 | `EEID_VIEW_RETURN` | [Newline Characters command](../../cmd/view/view_return) |
| 4533 | `EEID_VIEW_EOF` | [EOF command](../../cmd/view/view_eof) |
| 4534 | `EEID_VIEW_TAB` | [Tabs command](../../cmd/view/view_tab) |
| 4535 | `EEID_VIEW_SPACE` | [Spaces command](../../cmd/view/view_space) |
| 4536 | `EEID_VIEW_WIDE_SPACE` | [Wide Spaces command](../../cmd/view/view_wide_space) |
| 4537 | `EEID_VIEW_CR_LF_SEPARATE` | [CR and LF with Different Marks command](../../cmd/view/view_cr_lf_separate) |
| 4538 | `EEID_VIEW_CONTROL` | [Control Characters command](../../cmd/view/view_control) |
| 4539 | `EEID_VIEW_INDENT_GUIDES` | [Indent Guides command](../../cmd/view/view_indent_guides) |
| 4540 | `EEID_TOGGLE_AUTO_INDENT` | [Auto Indent command](../../cmd/view/toggle_auto_indent) |
| 4541 | `EEID_TOGGLE_SPACES_TAB` | [Insert Spaces for Tabs command](../../cmd/view/toggle_spaces_tab) |
| 4542 | `EEID_TOGGLE_WRAP_INDENT` | [Wrap Indent command](../../cmd/view/toggle_wrap_indent) |
| 4549 | `EEID_TOGGLE_OUTPUT_SHORTCUTS` | [Enable Shortcut Keys (Output Bar) command](../../cmd/view/toggle_output_shortcuts) |
| 4550 | `EEID_TAB_COLUMN_POPUP` | [Tab Columns command](../../cmd/view/tab_column_popup) |
| 4551 | `EEID_INDENT_COLUMN_POPUP` | [Indent Columns command](../../cmd/view/indent_column_popup) |
| 4559 | `EEID_SHOW_FIND_BAR` | [Find Toolbar command](../../cmd/view/show_find_bar) |
| 4561 | `EEID_SHOW_MARKERS_BAR` | [Markers Toolbar command](../../cmd/view/show_markers_bar) |
| 4585 | `EEID_MARKER_ENABLE_ALL` | [Enable All Markers command](../../cmd/view/marker_enable_all) |
| 4586 | `EEID_MARKER_DISABLE_ALL` | [Disable All Markers command](../../cmd/view/marker_disable_all) |
| 4587 | `EEID_MARKER_DELETE_ALL` | [Delete All Markers command](../../cmd/view/marker_delete_all) |
| 4736–4799 | `EEID_MRU_FONT1 ... + 63` | [Fonts List command](../../cmd/view/mru_font1) |
| 8704 | `EEID_CHARSET_DEFAULT` | [Normal Font command {{win}}](../../cmd/view/charset_default) |
| 8705 | `EEID_CHARSET_ARABIC` | [Arabic Font command {{win}}](../../cmd/view/charset_arabic) |
| 8706 | `EEID_CHARSET_BALTIC` | [Baltic Font command {{win}}](../../cmd/view/charset_baltic) |
| 8707 | `EEID_CHARSET_CENTRAL_EUROPE` | [Central European Font command {{win}}](../../cmd/view/charset_central_europe) |
| 8708 | `EEID_CHARSET_CHINESE_SIMPLIFIED` | [Simplified Chinese Font command {{win}}](../../cmd/view/charset_chinese_simplified) |
| 8709 | `EEID_CHARSET_CHINESE_TRADITIONAL` | [Traditional Chinese Font command {{win}}](../../cmd/view/charset_chinese_traditional) |
| 8710 | `EEID_CHARSET_CYRILLIC` | [Cyrillic Font command {{win}}](../../cmd/view/charset_cyrillic) |
| 8711 | `EEID_CHARSET_GREEK` | [Greek Font command {{win}}](../../cmd/view/charset_greek) |
| 8712 | `EEID_CHARSET_HEBREW` | [Hebrew Font command {{win}}](../../cmd/view/charset_hebrew) |
| 8713 | `EEID_CHARSET_JAPANESE` | [Japanese Font command {{win}}](../../cmd/view/charset_japanese) |
| 8714 | `EEID_CHARSET_KOREAN` | [Korean Font command {{win}}](../../cmd/view/charset_korean) |
| 8715 | `EEID_CHARSET_THAI` | [Thai Font command {{win}}](../../cmd/view/charset_thai) |
| 8716 | `EEID_CHARSET_TURKISH` | [Turkish Font command {{win}}](../../cmd/view/charset_turkish) |
| 8717 | `EEID_CHARSET_VIETNAMESE` | [Vietnamese Font command {{win}}](../../cmd/view/charset_vietnamese) |
| 8718 | `EEID_CHARSET_WESTERN_EUROPE` | [Western European Font command {{win}}](../../cmd/view/charset_western_europe) |
| 8719 | `EEID_CHARSET_OEM` | [OEM/DOS Font command {{win}}](../../cmd/view/charset_oem) |
| 22592–22607 | `EEID_LAYOUT1 ... + 15` | [Layout command](../../cmd/view/layout1) |
| 22976–23231 | `EEID_TOOLBAR1 ... + 255` | [Toggle Toolbar command](../../cmd/view/toolbar1) |
| 23241 | `EEID_TAG_LINKS` | [Tag Links command](../../cmd/view/tag_links) |
| 23243 | `EEID_VIEW_WEB` | [Web Browser command](../../cmd/view/view_web) |
| 23251 | `EEID_SHOW_FAVORITES_BAR` | [Favorites Toolbar command](../../cmd/view/show_favorites_bar) |
| 23274 | `EEID_SHOW_MARKDOWN_BAR` | [Markdown/HTML Toolbar command](../../cmd/view/show_markdown_bar) |
| 23287 | `EEID_SHOW_SNIPPETS_BAR` | [Snippets Toolbar command](../../cmd/view/show_snippets_bar) |

## CSV category

| Number | Constant | Command |
| ---: | --- | --- |
| 3880 | `EEID_HEADING_TOGGLE` | [Toggle Headings (Freeze or Unfreeze Panes) command](../../cmd/csv/heading_toggle) |
| 3881 | `EEID_HEADING_SET` | [Set Headings (Freeze Panes) command](../../cmd/csv/heading_set) |
| 3882 | `EEID_HEADING_RESET` | [Column Heading 0 command](../../cmd/csv/heading_reset) |
| 3883 | `EEID_CONVERT_TO_FIXED_WIDTH` | [Convert to Fixed-Width Columns command](../../cmd/csv/convert_to_fixed_width) |
| 3884 | `EEID_ADD_REMOVE_SEPARATOR` | [Add/Remove Separator command](../../cmd/csv/add_remove_separator) |
| 3885 | `EEID_AUTO_ADD_SEPARATORS` | [Automatically Add Separators command](../../cmd/csv/auto_add_separators) |
| 3886 | `EEID_REMOVE_ALL_SEPARATORS` | [Remove All Separators command](../../cmd/csv/remove_all_separators) |
| 3887 | `EEID_INSERT_COLUMN` | [Insert Column Left command](../../cmd/csv/insert_column) |
| 3888 | `EEID_ADD_COLUMN` | [Add Column command](../../cmd/csv/add_column) |
| 3891 | `EEID_CSV_CONVERTER` | [CSV Converter command](../../cmd/csv/csv_converter) |
| 3893 | `EEID_SV_SEP_POPUP` | [Columns/Separators (Pop-up Menu) command](../../cmd/csv/sv_sep_popup) |
| 3894 | `EEID_HEADING_1` | [Column Heading 1 command](../../cmd/csv/heading_1) |
| 3895 | `EEID_HEADING_2` | [Column Heading 2 command](../../cmd/csv/heading_2) |
| 3896 | `EEID_HEADING_3` | [Column Heading 3 command](../../cmd/csv/heading_3) |
| 3897 | `EEID_HEADING_4` | [Column Heading 4 command](../../cmd/csv/heading_4) |
| 3898 | `EEID_HEADING_POPUP` | [Heading (Pop-up Menu) command](../../cmd/csv/heading_popup) |
| 3899 | `EEID_SV_POPUP` | [CSV (Pop-up Menu) command](../../cmd/csv/sv_popup) |
| 3900 | `EEID_READ_ONLY_HEADINGS` | [Read-Only in Column Headings command](../../cmd/csv/read_only_headings) |
| 3901 | `EEID_ADJUST_COLUMN_VISIBLE` | [Adjust Separator Positions (Visible Lines Only) command](../../cmd/csv/adjust_column_visible) |
| 3902 | `EEID_REMOVE_UNNECESSARY_QUOTES` | [Remove Unnecessary Quotes command](../../cmd/csv/remove_unnecessary_quotes) |
| 3921 | `EEID_JOIN_CSV` | [Join CSV command](../../cmd/csv/join_csv) |
| 3922 | `EEID_REMOVE_EMBEDDED_NL` | [Remove Embedded Newlines command](../../cmd/csv/remove_embedded_nl) |
| 3930 | `EEID_EXTRACT_COLUMNS` | [Extract Columns command](../../cmd/csv/extract_columns) |
| 3931 | `EEID_SELECT_COLUMN_WITH_HEADINGS` | [Select CSV Column with Headings command](../../cmd/csv/select_column_with_headings) |
| 3959 | `EEID_CSV_CELL_MODE` | [Cell Selection Mode command](../../cmd/csv/csv_cell_mode) |
| 3960 | `EEID_CSV_EDIT_CELL` | [Edit Cell (Cell Selection Mode Only) command](../../cmd/csv/csv_edit_cell) |
| 3965 | `EEID_INSERT_COLUMN_RIGHT` | [Insert Column Right command](../../cmd/csv/insert_column_right) |
| 3966 | `EEID_ADD_QUOTES` | [Quote All Cells command](../../cmd/csv/add_quotes) |
| 3985 | `EEID_HEADER_TOGGLE` | [Column Header command](../../cmd/csv/header_toggle) |
| 3986 | `EEID_HEADER_NUM` | [Use One-Based Numerical Characters for Column Header command](../../cmd/csv/header_num) |
| 3987 | `EEID_HEADER_ALPHA` | [Use Alphabetical Characters for Column Header command](../../cmd/csv/header_alpha) |
| 3988 | `EEID_HEADER_ZERO_BASE` | [Use Zero-Based Numerical Characters for Column Header command](../../cmd/csv/header_zero_base) |
| 3991 | `EEID_FLASH_FILL` | [Flash Fill (Cell Selection Mode Only) command](../../cmd/csv/flash_fill) |
| 3993 | `EEID_MAKE_COLUMNS_SAME` | [Make Number of Columns Same command](../../cmd/csv/make_columns_same) |
| 3998 | `EEID_DUPLICATE_COLUMN` | [Duplicate Columns command](../../cmd/csv/duplicate_column) |
| 4017 | `EEID_RIGHT_EDGE` | [Right Edge (Cell Selection Mode Only) command](../../cmd/csv/right_edge) |
| 4018 | `EEID_LEFT_EDGE` | [Left Edge (Cell Selection Mode Only) command](../../cmd/csv/left_edge) |
| 4019 | `EEID_TOP_EDGE` | [Top Edge (Cell Selection Mode Only) command](../../cmd/csv/top_edge) |
| 4020 | `EEID_BOTTOM_EDGE` | [Bottom Edge (Cell Selection Mode Only) command](../../cmd/csv/bottom_edge) |
| 4021 | `EEID_SHIFT_RIGHT_EDGE` | [Right Edge Extend (Cell Selection Mode Only) command](../../cmd/csv/shift_right_edge) |
| 4022 | `EEID_SHIFT_LEFT_EDGE` | [Left Edge Extend (Cell Selection Mode Only) command](../../cmd/csv/shift_left_edge) |
| 4023 | `EEID_SHIFT_TOP_EDGE` | [Top Edge Extend (Cell Selection Mode Only) command](../../cmd/csv/shift_top_edge) |
| 4024 | `EEID_SHIFT_BOTTOM_EDGE` | [Bottom Edge Extend (Cell Selection Mode Only) command](../../cmd/csv/shift_bottom_edge) |
| 4033 | `EEID_CLEAR_CONTENTS` | [Clear Contents (Cell Selection Mode Only) command](../../cmd/csv/clear_contents) |
| 4046 | `EEID_MOVE_COLUMN` | [Move/Copy Columns command](../../cmd/csv/move_column) |
| 4047 | `EEID_COMBINE_COLUMNS` | [Combine Columns command](../../cmd/csv/combine_columns) |
| 4052 | `EEID_RESET_COLUMN_WIDTH` | [Reset Column Width command](../../cmd/csv/reset_column_width) |
| 4057 | `EEID_SPLIT_COLUMN` | [Split Columns command](../../cmd/csv/split_column) |
| 4060 | `EEID_COMBINE_LINES` | [Combine Lines command](../../cmd/csv/combine_lines) |
| 4067 | `EEID_CSV_HIDE_QUOTES` | [Hide Quotes Temporarily command](../../cmd/csv/csv_hide_quotes) |
| 4077 | `EEID_CSV_NEXT_CELL` | [Next Cell (Cell Selection Mode Only) command](../../cmd/csv/csv_next_cell) |
| 4078 | `EEID_CSV_PREV_CELL` | [Previous Cell (Cell Selection Mode Only) command](../../cmd/csv/csv_prev_cell) |
| 4079 | `EEID_CSV_UP` | [Cell Above (Cell Selection Mode Only) command](../../cmd/csv/csv_up) |
| 4080 | `EEID_CSV_DOWN` | [Cell Below (Cell Selection Mode Only) command](../../cmd/csv/csv_down) |
| 4081 | `EEID_PIVOT_TABLE` | [Pivot Table command](../../cmd/csv/pivot_table) |
| 4082 | `EEID_TRANSPOSE` | [Transpose command](../../cmd/csv/transpose) |
| 4083 | `EEID_UNPIVOT` | [Unpivot command](../../cmd/csv/unpivot) |
| 4087 | `EEID_HIDE_COLUMN` | [Hide Columns command](../../cmd/csv/hide_column) |
| 4088 | `EEID_UNHIDE_COLUMN` | [Unhide Columns command](../../cmd/csv/unhide_column) |
| 4091 | `EEID_ROW_HEADING_RESET` | [Row Heading 0 command](../../cmd/csv/row_heading_reset) |
| 4092 | `EEID_ROW_HEADING_1` | [Row Heading 1 command](../../cmd/csv/row_heading_1) |
| 4093 | `EEID_ROW_HEADING_2` | [Row Heading 2 command](../../cmd/csv/row_heading_2) |
| 4094 | `EEID_ROW_HEADING_3` | [Row Heading 3 command](../../cmd/csv/row_heading_3) |
| 4095 | `EEID_ROW_HEADING_4` | [Row Heading 4 command](../../cmd/csv/row_heading_4) |
| 4459 | `EEID_MODE_CSV` | [CSV Mode command](../../cmd/csv/mode_csv) |
| 4460 | `EEID_ADJUST_COLUMN` | [Adjust Separator Positions (Whole Document) command](../../cmd/csv/adjust_column) |
| 4461 | `EEID_SELECT_COLUMN` | [Select CSV Column without Headings command](../../cmd/csv/select_column) |
| 4471 | `EEID_MODE_TSV` | [TSV Mode command](../../cmd/csv/mode_tsv) |
| 4472 | `EEID_MODE_NORMAL` | [Normal Mode command](../../cmd/csv/mode_normal) |
| 4476 | `EEID_MODE_DSV` | [User-Defined DSV Mode command](../../cmd/csv/mode_dsv) |
| 4489 | `EEID_SELECT_CELL` | [Select Cell command](../../cmd/csv/select_cell) |
| 4490 | `EEID_NEXT_CELL` | [Next Cell command](../../cmd/csv/next_cell) |
| 4491 | `EEID_PREV_CELL` | [Previous Cell command](../../cmd/csv/prev_cell) |
| 22528–22591 | `EEID_SV_MODE ... + 63` | [CSV (multiple items) command](../../cmd/csv/sv_mode) |
| 22656–22719 | `EEID_CONVERT_TO_SV ... + 63` | [Convert to CSV (multiple items) command](../../cmd/csv/convert_to_sv) |
| 23232 | `EEID_ALIGN_LEFT` | [Align Left command](../../cmd/csv/align_left) |
| 23233 | `EEID_ALIGN_CENTER` | [Align Center command](../../cmd/csv/align_center) |
| 23234 | `EEID_ALIGN_RIGHT` | [Align Right command](../../cmd/csv/align_right) |
| 23239 | `EEID_MANAGE_COLUMNS` | [Manage Columns command](../../cmd/csv/manage_columns) |

## Sort category

| Number | Constant | Command |
| ---: | --- | --- |
| 3903 | `EEID_SORT_MULTI` | [Advanced Sort command](../../cmd/sort/sort_multi) |
| 3917 | `EEID_SORT_LENGTH_A` | [Sort Shortest to Longest command](../../cmd/sort/sort_length_a) |
| 3918 | `EEID_SORT_LENGTH_D` | [Sort Longest to Shortest command](../../cmd/sort/sort_length_d) |
| 3920 | `EEID_DELETE_DUPLICATE_ADVANCED` | [Delete/Bookmark Duplicate Lines (Advanced) command](../../cmd/sort/delete_duplicate_advanced) |
| 3945 | `EEID_SORT_WORDS_A` | [Sort Fewest to Most Words command](../../cmd/sort/sort_words_a) |
| 3946 | `EEID_SORT_WORDS_D` | [Sort Most to Fewest Words command](../../cmd/sort/sort_words_d) |
| 3972 | `EEID_SORT_DATE_A` | [Sort Date and Time Oldest to Newest command](../../cmd/sort/sort_date_a) |
| 3973 | `EEID_SORT_DATE_D` | [Sort Date and Time Newest to Oldest command](../../cmd/sort/sort_date_d) |
| 4001 | `EEID_SORT_OCCURRENCE_A` | [Sort by Occurrence Ascending command](../../cmd/sort/sort_occurrence_a) |
| 4002 | `EEID_SORT_OCCURRENCE_D` | [Sort by Occurrence Descending command](../../cmd/sort/sort_occurrence_d) |
| 4003 | `EEID_SORT_RANDOM` | [Sort Randomly command](../../cmd/sort/sort_random) |
| 4034 | `EEID_SORT_IPV4_A` | [Sort IPv4 Addresses Ascending command](../../cmd/sort/sort_ipv4_a) |
| 4035 | `EEID_SORT_IPV4_D` | [Sort IPv4 Addresses Descending command](../../cmd/sort/sort_ipv4_d) |
| 4036 | `EEID_SORT_IPV6_A` | [Sort IPv6 Addresses Ascending command](../../cmd/sort/sort_ipv6_a) |
| 4037 | `EEID_SORT_IPV6_D` | [Sort IPv6 Addresses Descending command](../../cmd/sort/sort_ipv6_d) |
| 4039 | `EEID_SORT_REVERSE` | [Sort Reverse command](../../cmd/sort/sort_reverse) |
| 4477 | `EEID_SORT_TEXT_A` | [Sort A to Z command](../../cmd/sort/sort_text_a) |
| 4478 | `EEID_SORT_TEXT_D` | [Sort Z to A command](../../cmd/sort/sort_text_d) |
| 4479 | `EEID_SORT_NUM_A` | [Sort Smallest to Largest command](../../cmd/sort/sort_num_a) |
| 4480 | `EEID_SORT_NUM_D` | [Sort Largest to Smallest command](../../cmd/sort/sort_num_d) |
| 4564 | `EEID_DELETE_DUPLICATE` | [Delete Duplicate Lines command](../../cmd/sort/delete_duplicate) |
| 23237 | `EEID_SORT_SEL` | [Sort/Remove Duplicate Split Strings in Selection command](../../cmd/sort/sort_sel) |
| 23238 | `EEID_SORT_COLUMNS` | [Sort Columns command](../../cmd/sort/sort_columns) |
| 23286 | `EEID_SORT_SIMILARITY` | [Sort by Similarity command](../../cmd/sort/sort_similarity) |

## Compare category

| Number | Constant | Command |
| ---: | --- | --- |
| 3996 | `EEID_COMPARE_GENERATE_REPORT` | [Generate Report command](../../cmd/diff/compare_generate_report) |
| 4048 | `EEID_COMPARE_JUMP_TO_OTHER` | [Jump to Other command](../../cmd/diff/compare_jump_to_other) |
| 4085 | `EEID_SPLIT_VIEW_DIRECT` | [Split View command](../../cmd/diff/split_view_direct) |
| 4089 | `EEID_COMPARE_PREV_CHAR` | [Previous Changed Character command](../../cmd/diff/compare_prev_char) |
| 4090 | `EEID_COMPARE_NEXT_CHAR` | [Next Changed Character command](../../cmd/diff/compare_next_char) |
| 4492 | `EEID_COMPARE_DIRECT` | [Compare command](../../cmd/diff/compare_direct) |
| 4493 | `EEID_COMPARE_OPTIONS` | [Compare with Options command](../../cmd/diff/compare_options) |
| 4494 | `EEID_COMPARE_RESCAN` | [Rescan command](../../cmd/diff/compare_rescan) |
| 4495 | `EEID_SYNC_SCROLL_DIRECT` | [Synchronize Scrolling command](../../cmd/diff/sync_scroll_direct) |
| 4496 | `EEID_SYNC_SCROLL_OPTIONS` | [Synchronize Scrolling with Options command](../../cmd/diff/sync_scroll_options) |
| 4497 | `EEID_COMPARE_RESET` | [Reset command](../../cmd/diff/compare_reset) |
| 4498 | `EEID_IGNORE_LEAD_SPACE` | [Ignore Leading Spaces command](../../cmd/diff/ignore_lead_space) |
| 4499 | `EEID_IGNORE_TRAIL_SPACE` | [Ignore Trailing Spaces command](../../cmd/diff/ignore_trail_space) |
| 4500 | `EEID_IGNORE_EMBEDDED_SPACE` | [Ignore Embedded Spaces command](../../cmd/diff/ignore_embedded_space) |
| 4501 | `EEID_IGNORE_CASES` | [Ignore Case command](../../cmd/diff/ignore_cases) |
| 4502 | `EEID_IGNORE_RETURNS` | [Ignore Newline Characters command](../../cmd/diff/ignore_returns) |
| 4503 | `EEID_IGNORE_COMMENT` | [Ignore Comments command](../../cmd/diff/ignore_comment) |
| 4504 | `EEID_IGNORE_ENCODING` | [Ignore Encodings command](../../cmd/diff/ignore_encoding) |
| 4505 | `EEID_SYNC_VERT` | [Synchronize Vertical Scrolling command](../../cmd/diff/sync_vert) |
| 4506 | `EEID_SYNC_HORZ` | [Synchronize Horizontal Scrolling command](../../cmd/diff/sync_horz) |
| 4507 | `EEID_SYNC_CARET` | [Synchronize Cursor Positions command](../../cmd/diff/sync_caret) |
| 4508 | `EEID_COMPARE_SAVE_OPTIONS` | [Save Options command](../../cmd/diff/compare_save_options) |
| 4509 | `EEID_COMPARE_PREV` | [Previous Change command](../../cmd/diff/compare_prev) |
| 4510 | `EEID_COMPARE_NEXT` | [Next Change command](../../cmd/diff/compare_next) |
| 4546 | `EEID_SYNC_RESTORE_POS` | [Restore Window Positions When Finished command](../../cmd/diff/sync_restore_pos) |
| 4556 | `EEID_COMPARE_PREV_LINE` | [Previous Changed Line command](../../cmd/diff/compare_prev_line) |
| 4557 | `EEID_COMPARE_NEXT_LINE` | [Next Changed Line command](../../cmd/diff/compare_next_line) |
| 4593 | `EEID_COMPARE_BOOKMARK` | [Bookmark Changes command](../../cmd/diff/compare_bookmark) |
| 23247 | `EEID_COPY_TO_OTHER` | [Copy to Other command](../../cmd/diff/copy_to_other) |
| 23248 | `EEID_COPY_ALL_TO_OTHER` | [Copy All to Other command](../../cmd/diff/copy_all_to_other) |

## Macros category

| Number | Constant | Command |
| ---: | --- | --- |
| 3954 | `EEID_CUSTOMIZE_MACRO_MY_MACROS` | [Customize Macros - My Macros command](../../cmd/macros/customize_macro_my_macros) |
| 3955 | `EEID_CUSTOMIZE_MACRO_OPTIONS` | [Customize Macros - Options command](../../cmd/macros/customize_macro_options) |
| 4066 | `EEID_MACRO_STOP` | [Stop Macro command](../../cmd/macros/macro_stop) |
| 4074 | `EEID_MACRO_RUN_CLIPBOARD` | [Run Clipboard Macro command](../../cmd/macros/macro_run_clipboard) |
| 4216 | `EEID_QUICK_MACRO_RECORD` | [Start/Stop Macro Record command](../../cmd/macros/quick_macro_record) |
| 4217 | `EEID_QUICK_MACRO_RUN` | [Run Macro command](../../cmd/macros/quick_macro_run) |
| 4346 | `EEID_MACRO_SAVE` | [Save Macro command](../../cmd/macros/macro_save) |
| 4347 | `EEID_MACRO_SELECT` | [Select Macro command](../../cmd/macros/macro_select) |
| 4348 | `EEID_MACRO_EDIT` | [Edit Macro command](../../cmd/macros/macro_edit) |
| 4349 | `EEID_MACRO_SELECT_THIS` | [Select This Macro command](../../cmd/macros/macro_select_this) |
| 4350 | `EEID_CUSTOMIZE_MACRO` | [Customize Macros command](../../cmd/macros/customize_macro) |
| 4360 | `EEID_MACRO_HELP` | [Macro Reference command](../../cmd/macros/macro_help) |
| 4361 | `EEID_MACRO_HELP_WORD` | [Find Macro Keyword command](../../cmd/macros/macro_help_word) |
| 4364 | `EEID_MACRO_RUN_OPTIONS` | [Run Macro with Temporary Options command](../../cmd/macros/macro_run_options) |
| 9216–10239 | `EEID_MACRO1 ... + 1023` | [Macros List command](../../cmd/macros/macro1) |

## Tools category

| Number | Constant | Command |
| ---: | --- | --- |
| 3847 | `EEID_CONFIG_ASSOCIATE` | [Associate Configuration command](../../cmd/tools/configuration_associations) |
| 3860 | `EEID_RESET_ALL` | [Reset All Settings command](../../cmd/tools/reset_all_settings) |
| 3948 | `EEID_START_WINDOW` | [Start Window command](../../cmd/tools/start_window) |
| 3951 | `EEID_QL_COMMANDS` | [Search Commands command](../../cmd/tools/ql_commands) |
| 3952 | `EEID_QL_OPTIONS` | [Search Options command](../../cmd/tools/ql_options) |
| 4219 | `EEID_CUSTOMIZE` | [Properties for Current Configuration command](../../cmd/tools/customize) |
| 4220 | `EEID_CONFIG_POPUP` | [Select Configuration (Pop-up Menu) command](../../cmd/tools/config_popup) |
| 4221 | `EEID_CONFIG` | [Define Configurations command](../../cmd/tools/config) |
| 4222 | `EEID_COMMON_SETTINGS` | [Customize command](../../cmd/tools/common_settings) |
| 4223 | `EEID_FILE_ASSOCIATE` | [Associate with EmEditor command {{win}}](../../cmd/tools/file_associate) |
| 4224 | `EEID_CUSTOMIZE_TOOLBAR` | [Customize Toolbars command](../../cmd/tools/customize_toolbar) |
| 4238 | `EEID_CUSTOMIZE_PLUG_INS` | [Customize Plug-ins command](../../cmd/tools/customize_plug_ins) |
| 4267 | `EEID_ALL_COMMANDS` | [All Commands command](../../cmd/tools/all_commands) |
| 4270 | `EEID_ALL_PROP` | [Properties for All Configurations command](../../cmd/tools/all_prop) |
| 4273 | `EEID_CUSTOMIZE_TRAY` | [Customize Tray Icon command {{win}}](../../cmd/tools/customize_tray) |
| 4301 | `EEID_CONTEXT_MENU` | [Context Menu command](../../cmd/tools/context_menu) |
| 4324 | `EEID_CUSTOMIZE_TOOLS` | [Customize Tools command](../../cmd/tools/customize_tools) |
| 4380 | `EEID_IMPORT_EXPORT` | [Import and Export Wizard command](../../cmd/tools/import_export) |
| 4429 | `EEID_USER_MENU1` | [User Menu (1) command](../../cmd/tools/user_menu1) |
| 4430 | `EEID_USER_MENU2` | [User Menu (2) command](../../cmd/tools/user_menu2) |
| 4431 | `EEID_USER_MENU3` | [User Menu (3) command](../../cmd/tools/user_menu3) |
| 4432 | `EEID_USER_MENU4` | [User Menu (4) command](../../cmd/tools/user_menu4) |
| 4433 | `EEID_USER_MENU5` | [User Menu (5) command](../../cmd/tools/user_menu5) |
| 4434 | `EEID_USER_MENU6` | [User Menu (6) command](../../cmd/tools/user_menu6) |
| 4435 | `EEID_USER_MENU7` | [User Menu (7) command](../../cmd/tools/user_menu7) |
| 4436 | `EEID_USER_MENU8` | [User Menu (8) command](../../cmd/tools/user_menu8) |
| 4451 | `EEID_TERMINATE_TOOL` | [Terminate Tool Job command](../../cmd/tools/terminate_tool) |
| 4455 | `EEID_CUSTOMIZE_JUMP_LIST` | [Customize Jump List command {{win}}](../../cmd/tools/customize_jump_list) |
| 4562 | `EEID_CUSTOMIZE_MARKERS` | [Customize Markers command](../../cmd/tools/customize_markers) |
| 4606 | `EEID_SPLIT_TO_FILES` | [Split a File command](../../cmd/tools/split_to_files) |
| 4607 | `EEID_COMBINE_FILES` | [Combine Files command](../../cmd/tools/combine_files) |
| 4608 | `EEID_SEARCH_ALL_COMMANDS` | [Quick Launch command](../../cmd/tools/search_all_commands) |
| 5120–5375 | `EEID_SELECT_CONFIG ... + 255` | [Configurations List command](../../cmd/tools/select_config) |
| 5632–5887 | `EEID_PLUG_IN1 ... + 255` | [Plug-ins List command](../../cmd/tools/plug_in1) |
| 8192–8447 | `EEID_TOOL1 ... + 255` | [Tools List command](../../cmd/tools/tool1) |
| 8960 | `EEID_PROPERTY_MARGIN` | [General Properties command](../../cmd/tools/property_margin) |
| 8961 | `EEID_PROPERTY_SCROLL` | [Scroll Properties command](../../cmd/tools/property_scroll) |
| 8962 | `EEID_PROPERTY_FILE` | [File Properties command](../../cmd/tools/property_file) |
| 8963 | `EEID_PROPERTY_BACKUP` | [Backup Properties command](../../cmd/tools/property_backup) |
| 8964 | `EEID_PROPERTY_AUTO_SAVE` | [Auto Save Properties command](../../cmd/tools/property_auto_save) |
| 8966 | `EEID_PROPERTY_KINSOKU` | [Wrap Properties command](../../cmd/tools/property_kinsoku) |
| 8967 | `EEID_PROPERTY_FACE` | [No Wrap Properties command](../../cmd/tools/property_face) |
| 8968 | `EEID_PROPERTY_HILITE` | [Highlight (1) Properties command](../../cmd/tools/property_hilite) |
| 8969 | `EEID_PROPERTY_COMMENT` | [Highlight (2) Properties command](../../cmd/tools/property_comment) |
| 8970 | `EEID_PROPERTY_SHOW` | [Display Properties command](../../cmd/tools/property_show) |
| 8971 | `EEID_PROPERTY_MARK` | [Marks Properties command](../../cmd/tools/property_mark) |
| 8972 | `EEID_PROPERTY_PRINT` | [Print Properties command](../../cmd/tools/property_print) |
| 8973 | `EEID_PROPERTY_LINK` | [Link Properties command](../../cmd/tools/property_link) |
| 8974 | `EEID_PROPERTY_KEYBOARD` | [Keyboard Properties command](../../cmd/tools/property_keyboard) |
| 8975 | `EEID_PROPERTY_SPELL` | [Spelling Properties command](../../cmd/tools/property_spell) |
| 8976 | `EEID_PROPERTY_OUTLINE` | [Outline Properties command](../../cmd/tools/property_outline) |
| 8977 | `EEID_PROPERTY_INDENT` | [Tab/Indent Properties command](../../cmd/tools/property_indent) |
| 8978 | `EEID_PROPERTY_FILE_NEW` | [New File Details Properties command](../../cmd/tools/property_file_new) |
| 8979 | `EEID_PROPERTY_FILE_SAVE` | [Save File Details Properties command](../../cmd/tools/property_file_save) |
| 8980 | `EEID_PROPERTY_VALIDATION` | [Syntax Check Properties command](../../cmd/tools/property_validation) |
| 8981 | `EEID_PROPERTY_CHAR_CHECK` | [Character Check Properties command](../../cmd/tools/property_char_check) |
| 8982 | `EEID_PROPERTY_LANGUAGE_SERVER` | [Language Server Properties command](../../cmd/tools/property_language_server) |
| 9040 | `EEID_CUSTOMIZE_FILE` | [Customize File command](../../cmd/tools/customize_file) |
| 9041 | `EEID_CUSTOMIZE_SEARCH` | [Customize Search command](../../cmd/tools/customize_search) |
| 9042 | `EEID_CUSTOMIZE_HISTORY` | [Customize History command](../../cmd/tools/customize_history) |
| 9043 | `EEID_CUSTOMIZE_WINDOW` | [Customize Window command](../../cmd/tools/customize_window) |
| 9044 | `EEID_CUSTOMIZE_TAB` | [Customize Tab command](../../cmd/tools/customize_tab) |
| 9045 | `EEID_CUSTOMIZE_STATUS` | [Customize Status command](../../cmd/tools/customize_status) |
| 9046 | `EEID_CUSTOMIZE_ADVANCED` | [Customize Advanced command](../../cmd/tools/customize_advanced) |
| 9047 | `EEID_CUSTOMIZE_LANG` | [Customize Language command](../../cmd/tools/customize_lang) |
| 9048 | `EEID_CUSTOMIZE_SHORTCUT` | [Customize Shortcut command {{win}}](../../cmd/tools/customize_shortcut) |
| 9049 | `EEID_CUSTOMIZE_EDIT` | [Customize Edit command](../../cmd/tools/customize_edit) |
| 9050 | `EEID_CUSTOMIZE_MARKS` | [Customize Marks command](../../cmd/tools/customize_marks) |
| 9051 | `EEID_CUSTOMIZE_VIEW` | [Customize View command](../../cmd/tools/customize_view) |
| 9052 | `EEID_CUSTOMIZE_MOUSE` | [Customize Mouse command](../../cmd/tools/customize_mouse) |
| 9053 | `EEID_CUSTOMIZE_SORT` | [Customize Sort command](../../cmd/tools/customize_sort) |
| 9054 | `EEID_CUSTOMIZE_OUTLINE` | [Customize Outline command](../../cmd/tools/customize_outline) |
| 9055 | `EEID_CUSTOMIZE_SV` | [Customize CSV Formats command](../../cmd/tools/customize_sv) |
| 9056 | `EEID_CUSTOMIZE_FORMAT` | [Customize Format command](../../cmd/tools/customize_format) |
| 9057 | `EEID_CUSTOMIZE_ACTIVE_STRING` | [Customize Active String command](../../cmd/tools/customize_active_string) |
| 9058 | `EEID_CUSTOMIZE_RENDERING` | [Customize Text Rendering command {{win}}](../../cmd/tools/customize_rendering) |
| 9059 | `EEID_CUSTOMIZE_WORKSPACE` | [Customize Workspace command](../../cmd/tools/customize_workspace) |
| 9060 | `EEID_CUSTOMIZE_SYNC` | [Customize Sync command](../../cmd/tools/customize_sync) |
| 9061 | `EEID_CUSTOMIZE_OPTIMIZATION` | [Customize Optimization command](../../cmd/tools/customize_optimization) |
| 9062 | `EEID_CUSTOMIZE_VALIDATION` | [Customize Syntax Check command](../../cmd/tools/customize_validation) |
| 9063 | `EEID_CUSTOMIZE_NOTIFICATIONS` | [Customize Notifications command](../../cmd/tools/customize_notifications) |
| 9064 | `EEID_CUSTOMIZE_UPDATE` | [Customize Update command](../../cmd/tools/customize_update) |
| 9065 | `EEID_CUSTOMIZE_URI_SCHEMES` | [Customize URI Schemes command](../../cmd/tools/customize_uri_schemes) |
| 9066 | `EEID_CUSTOMIZE_CLIPBOARD` | [Customize Clipboard command](../../cmd/tools/customize_clipboard) |
| 9067 | `EEID_CUSTOMIZE_LAYOUTS` | [Customize Layouts command](../../cmd/tools/customize_layouts) |
| 9068 | `EEID_CUSTOMIZE_CSV_OPTIONS` | [Customize CSV Options command](../../cmd/tools/customize_csv_options) |
| 9069 | `EEID_CUSTOMIZE_WEB` | [Customize Web Browser command](../../cmd/tools/customize_web) |
| 9070 | `EEID_CUSTOMIZE_HELP` | [Customize Help command](../../cmd/tools/customize_help) |
| 9072 | `EEID_CUSTOMIZE_FAVORITES` | [Customize Favorites command](../../cmd/tools/customize_favorites) |
| 9075 | `EEID_CUSTOMIZE_MARKDOWN` | [Customize Markdown command](../../cmd/tools/customize_markdown) |
| 9076 | `EEID_CUSTOMIZE_PROXY` | [Customize Proxy command {{win}}](../../cmd/tools/customize_proxy) |
| 9077 | `EEID_CUSTOMIZE_TOOLBAR_OPTIONS` | [Customize Toolbar Options command](../../cmd/tools/customize_toolbar_options) |
| 9078 | `EEID_CUSTOMIZE_TOOLBAR_BUTTONS` | [Customize Toolbar Buttons command](../../cmd/tools/customize_toolbar_buttons) |
| 9079 | `EEID_CUSTOMIZE_MENUS` | [Customize Menus command](../../cmd/tools/customize_menus) |
| 9080 | `EEID_CUSTOMIZE_ENCODINGS` | [Customize File Encodings command](../../cmd/tools/customize_encodings) |
| 9081 | `EEID_CUSTOMIZE_SNIPPETS` | [Customize Snippets command](../../cmd/tools/customize_snippets) |
| 9082 | `EEID_CUSTOMIZE_FAST_VIEW` | [Customize Fast View command](../../cmd/tools/customize_fast_view) |

## Window category

| Number | Constant | Command |
| ---: | --- | --- |
| 3864 | `EEID_SCROLL_TOP` | [Scroll Top command](../../cmd/window/scroll-top) |
| 3865 | `EEID_SCROLL_BOTTOM` | [Scroll Bottom command](../../cmd/window/scroll-bottom) |
| 3866 | `EEID_SCROLL_PAGE_UP` | [Scroll Page Up command](../../cmd/window/scroll-pageup) |
| 3867 | `EEID_SCROLL_PAGE_DOWN` | [Scroll Page Down command](../../cmd/window/scroll-pagedown) |
| 3868 | `EEID_SCROLL_PAGE_LEFT` | [Scroll Page Left command](../../cmd/window/scroll-pageleft) |
| 3869 | `EEID_SCROLL_PAGE_RIGHT` | [Scroll Page Right command](../../cmd/window/scroll-pageright) |
| 3870 | `EEID_SCROLL_LEFT_EDGE` | [Scroll Left Edge command](../../cmd/window/scroll_left_edge) |
| 3871 | `EEID_SCROLL_RIGHT_EDGE` | [Scroll Right Edge command](../../cmd/window/scroll_right_edge) |
| 3975 | `EEID_MINIMAP_TOGGLE` | [Minimap command](../../cmd/window/minimap_toggle) |
| 3976 | `EEID_MINIMAP_ZOOM_IN` | [Zoom In Minimap command](../../cmd/window/minimap_zoom_in) |
| 3977 | `EEID_MINIMAP_ZOOM_OUT` | [Zoom Out Minimap command](../../cmd/window/minimap_zoom_out) |
| 3978 | `EEID_MINIMAP_ENTIRE_MAP` | [Show Entire Minimap command](../../cmd/window/minimap_entire_map) |
| 3989 | `EEID_SCROLL_MARKS_TOGGLE` | [Toggle Markers on Vertical Scroll Bar command](../../cmd/window/scroll_marks_toggle) |
| 4044 | `EEID_MINIMAP_HOVER` | [Show Minimap while Hovering command](../../cmd/window/minimap_hover) |
| 4170 | `EEID_SCROLL_UP` | [Line Scroll Up command](../../cmd/window/scroll_up) |
| 4171 | `EEID_SCROLL_DOWN` | [Line Scroll Down command](../../cmd/window/scroll_down) |
| 4214 | `EEID_NEXT_PANE` | [Next Pane command](../../cmd/window/next_pane) |
| 4215 | `EEID_PREV_PANE` | [Previous Pane command](../../cmd/window/prev_pane) |
| 4239 | `EEID_WINDOW_ALWAYS_TOP` | [Always on Top command](../../cmd/window/window_always_top) |
| 4240 | `EEID_WINDOW_SPLIT` | [Split command](../../cmd/window/window_split) |
| 4241 | `EEID_WINDOW_CASCADE` | [Cascade Windows command](../../cmd/window/window_cascade) |
| 4242 | `EEID_WINDOW_TILE_HORZ` | [Tile Windows Horizontally command](../../cmd/window/window_tile_horz) |
| 4243 | `EEID_WINDOW_TILE_VERT` | [Tile Windows Vertically command](../../cmd/window/window_tile_vert) |
| 4244 | `EEID_WINDOW_MINIMIZE_ALL` | [Minimize All command](../../cmd/window/window_minimize_all) |
| 4245 | `EEID_NEXT_WINDOW` | [Next command](../../cmd/window/next_window) |
| 4246 | `EEID_PREV_WINDOW` | [Previous command](../../cmd/window/prev_window) |
| 4284 | `EEID_DELETE_PANES` | [Remove Split command](../../cmd/window/window_delete_panes) |
| 4299 | `EEID_WINDOW_SPLIT_HORZ` | [Split Horizontally command](../../cmd/window/window_split_horz) |
| 4300 | `EEID_WINDOW_SPLIT_VERT` | [Split Vertically command](../../cmd/window/window_split_vert) |
| 4335 | `EEID_WINDOW_SPLIT_HORZ_FIX` | [Split Horizontally and Fix Position command](../../cmd/window/window_split_horz_fix) |
| 4336 | `EEID_WINDOW_SPLIT_VERT_FIX` | [Split Vertically and Fix Position command](../../cmd/window/window_split_vert_fix) |
| 4342 | `EEID_WINDOW_COMBINE` | [Enable Tabs command](../../cmd/window/window_combine) |
| 4343 | `EEID_WINDOW_ALWAYS_TOP_ON` | [Always on Top - On command](../../cmd/window/window_always_top_on) |
| 4344 | `EEID_WINDOW_ALWAYS_TOP_OFF` | [Always on Top - Off command](../../cmd/window/window_always_top_off) |
| 4382 | `EEID_WINDOW_MOVE_NEXT` | [Move Next command](../../cmd/window/window_move_next) |
| 4383 | `EEID_WINDOW_MOVE_PREV` | [Move Previous command](../../cmd/window/window_move_prev) |
| 4385 | `EEID_WINDOW_SPLIT_HORZ_TOGGLE` | [Toggle Horizontal Split command](../../cmd/window/window_split_horz_toggle) |
| 4386 | `EEID_WINDOW_SPLIT_VERT_TOGGLE` | [Toggle Vertical Split command](../../cmd/window/window_split_vert_toggle) |
| 4387 | `EEID_GROUP_CLOSE_ALL` | [Close Group command](../../cmd/window/group_close_all) |
| 4388 | `EEID_GROUP_CLOSE_OTHERS` | [Close All Others in Group command](../../cmd/window/group_close_others) |
| 4389 | `EEID_GROUP_CLOSE_LEFT` | [Close All Left in Group command](../../cmd/window/group_close_left) |
| 4390 | `EEID_GROUP_CLOSE_RIGHT` | [Close All Right in Group command](../../cmd/window/group_close_right) |
| 4391 | `EEID_NEW_GROUP` | [New Group command](../../cmd/window/new_group) |
| 4392 | `EEID_NEW_GROUP_MINIMIZE` | [New Minimized Group command](../../cmd/window/new_group_minimize) |
| 4393 | `EEID_NEW_GROUP_CASCADE` | [New Cascade Group command](../../cmd/window/new_group_cascade) |
| 4394 | `EEID_NEW_GROUP_HORZ` | [New Horizontal Group command](../../cmd/window/new_group_horz) |
| 4395 | `EEID_NEW_GROUP_VERT` | [New Vertical Group command](../../cmd/window/new_group_vert) |
| 4396 | `EEID_MOVE_PREV_GROUP` | [Move to Previous Group command](../../cmd/window/move_prev_group) |
| 4397 | `EEID_MOVE_NEXT_GROUP` | [Move to Next Group command](../../cmd/window/move_next_group) |
| 4406 | `EEID_RESTORE_POS` | [Restore Window Position command](../../cmd/window/restore_pos) |
| 4407 | `EEID_WINDOW_COMBINE_ON` | [Enable Tabs - On command](../../cmd/window/window_combine_on) |
| 4408 | `EEID_WINDOW_COMBINE_OFF` | [Enable Tabs - Off command](../../cmd/window/window_combine_off) |
| 4409 | `EEID_ACTIVE_PANE` | [Active Pane command](../../cmd/window/active_pane) |
| 4425 | `EEID_FOCUS_LEFT_BAR` | [Left Custom Bar command](../../cmd/window/left_custom_bar) |
| 4426 | `EEID_FOCUS_TOP_BAR` | [Top Custom Bar command](../../cmd/window/top_custom_bar) |
| 4427 | `EEID_FOCUS_RIGHT_BAR` | [Right Custom Bar command](../../cmd/window/right_custom_bar) |
| 4428 | `EEID_FOCUS_BOTTOM_BAR` | [Bottom Custom Bar command](../../cmd/window/bottom_custom_bar) |
| 4474 | `EEID_WINDOW_SCROLL_LEFT` | [Scroll Left command](../../cmd/window/scroll_left) |
| 4475 | `EEID_WINDOW_SCROLL_RIGHT` | [Scroll Right command](../../cmd/window/scroll_right) |
| 4523 | `EEID_SYNC_HORZ_SCROLL_SPLIT` | [Synchronize Horizontal Scrolling when Split command](../../cmd/window/sync_horz_scroll_split) |
| 4524 | `EEID_SYNC_VERT_SCROLL_SPLIT` | [Synchronize Vertical Scrolling when Split command](../../cmd/window/sync_vert_scroll_split) |
| 4543 | `EEID_RESTORE_COMBINED_POS` | [Restore Tabbed Window Position command](../../cmd/window/restore_combined_pos) |
| 4544 | `EEID_NEXT_ZORDER_DOC` | [Last Accessed Document command](../../cmd/window/next_zorder_doc) |
| 4545 | `EEID_PREV_ZORDER_DOC` | [Least Accessed Document command](../../cmd/window/prev_zorder_doc) |
| 4547 | `EEID_RIGHT_DOC` | [Right Document command](../../cmd/window/right_doc) |
| 4548 | `EEID_LEFT_DOC` | [Left Document command](../../cmd/window/left_doc) |
| 4552 | `EEID_NEXT_PANE_OR_BAR` | [Next Pane or Custom Bar command](../../cmd/window/next_pane_or_bar) |
| 4553 | `EEID_PREV_PANE_OR_BAR` | [Previous Pane or Custom Bar command](../../cmd/window/prev_pane_or_bar) |
| 5376–5631 | `EEID_WINDOW_MENU ... + 255` | [Documents List command](../../cmd/window/window_menu) |
| 23284 | `EEID_PANE_MENU` | [Custom Bar Options command](../../cmd/window/pane_menu) |

## AI category  (ChatAI plug-in)

| Number | Constant | Command |
| ---: | --- | --- |
| 8983 | `EEID_PROPERTY_AI_ASSIST` | [AI Assist Properties command](../../cmd/ai/property_ai_assist) |
| 9071 | `EEID_CUSTOMIZE_AI` | [Customize AI Options command](../../cmd/ai/customize_ai) |
| 9073 | `EEID_CUSTOMIZE_AI_LIST` | [Customize AI Prompts command](../../cmd/ai/customize_ai_list) |
| 23252 | `EEID_NEW_PROMPT` | [New Prompt command](../../cmd/ai/new_prompt) |
| 23253 | `EEID_SHOW_AI_BAR` | [AI Toolbar command](../../cmd/ai/show_ai_bar) |
| 23254 | `EEID_VIEW_CHAT_AI` | [Chat with AI command](../../cmd/ai/view_chat_ai) |
| 23288 | `EEID_AI_ASSISTED_WRITING` | [AI-Assisted Writing command](../../cmd/ai/ai_assisted_writing) |
| 29184–30207 | `EEID_AI_ITEM1 ... + 1023` | [AI Prompts command](../../cmd/ai/ai_item1) |

## Help category

| Number | Constant | Command |
| ---: | --- | --- |
| 3844 | `EEID_HELP_DOWNGRADE` | [Downgrade command](../../cmd/help/downgrade) |
| 3845 | `EEID_HELP_UPGRADE` | [Upgrade command](../../cmd/help/upgrade) |
| 3932 | `EEID_HELP_INTERNET` | [Online Help command {{win}}](../../cmd/help/help_internet) |
| 3933 | `EEID_HELP_LOCAL` | [Local Help command {{win}}](../../cmd/help/help_local) |
| 4058 | `EEID_SEND_FEEDBACK` | [Send Feedback command](../../cmd/help/send_feedback) |
| 4059 | `EEID_WRITE_REVIEW` | [Write a Review command](../../cmd/help/write_review) |
| 4247 | `EEID_HELP_FINDER` | [Search Help Topics command](../../cmd/help/help_finder) |
| 4248 | `EEID_HELP_REGIST` | [How to Purchase command](../../cmd/help/help_regist) |
| 4249 | `EEID_WEB_HOME` | [Go to EmEditor Home Page command](../../cmd/help/web_home) |
| 4250 | `EEID_APP_ABOUT` | [About EmEditor command](../../cmd/help/app_about) |
| 4298 | `EEID_KEYBOARD_MAP` | [Keyboard Map command](../../cmd/help/keyboard_map) |
| 4481 | `EEID_CHECK_UPDATES` | [Check for Updates command](../../cmd/help/check_updates) |
| 4482 | `EEID_CUSTOMIZE_UPDATE_CHECKER` | [Customize Update Checker command](../../cmd/help/customize_update_checker) |
| 23249 | `EEID_HELP_REGISTRATION_INFO` | [Registration Information command](../../cmd/help/registration_info) |
