# コマンド ID の一覧

このページでは、すべてのコマンドの ID を示します。コマンドを探すには、ブラウザーで CTRL+F キーを押します。コマンドを実行するには、プラグインでは [Editor\_ExecCommand](../macro/editor_execcommand) を、マクロでは [ExecuteCommandByID](../../macro/editor/editor_executecommandbyid) を使用します。

1 行に 2 つの番号がある場合、そのコマンドは、最近使ったファイルのように複数の項目がある一覧です。最初の番号に、1 番目の項目の場合は 0、2 番目の項目の場合は 1 というように加えてください。

## \[ファイル\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3843 | `EEID_FILE_SAVE_ALL_AS` | [\[すべてエンコードを指定して保存\] コマンド](../../cmd/file/file_save_all_as) |
| 3924 | `EEID_WORKSPACE_OPEN` | [\[ワークスペースを開く\] コマンド](../../cmd/file/workspace_open) |
| 3925 | `EEID_WORKSPACE_SAVE_AS` | [\[ワークスペースを名前を付けて保存\] コマンド](../../cmd/file/workspace_save_as) |
| 3926 | `EEID_WORKSPACE_SAVE_CURRENT` | [\[ワークスペースを上書き保存\] コマンド](../../cmd/file/workspace_save_current) |
| 3934 | `EEID_SAVE_CLOSE_DESKTOP` | [\[すべて保存して閉じる(現在のデスクトップのみ)\] コマンド](../../cmd/file/save_close_desktop) |
| 3935 | `EEID_CLOSE_DESKTOP` | [\[すべて閉じる(現在のデスクトップのみ)\] コマンド](../../cmd/file/close_desktop) |
| 3936 | `EEID_QUIT_DESKTOP` | [\[すべて保存しないで閉じる(現在のデスクトップのみ)\] コマンド](../../cmd/file/quit_desktop) |
| 3937 | `EEID_SAVE_WORKSPACE_CLOSE_DESKTOP` | [\[ワークスペースを保存してすべて保存して閉じる(現在のデスクトップのみ)\] コマンド](../../cmd/file/save_workspace_close_desktop) |
| 3938 | `EEID_SAVE_WORKSPACE_QUIT_DESKTOP` | [\[ワークスペースを保存してすべて閉じる(現在のデスクトップのみ)\] コマンド](../../cmd/file/save_workspace_quit_desktop) |
| 4051 | `EEID_ADVANCED_OPEN` | [\[高度に開く\] コマンド](../../cmd/file/advanced_open) |
| 4096 | `EEID_FILE_NEW` | [\[Textを新規作成\] コマンド](../../cmd/file/file_new) |
| 4097 | `EEID_FILE_OPEN` | [\[開く\] コマンド](../../cmd/file/file_open) |
| 4098 | `EEID_FILE_CLOSE_OPEN` | [\[閉じて開く\] コマンド](../../cmd/file/file_close_open) |
| 4099 | `EEID_FILE_SAVE` | [\[上書き保存\] コマンド](../../cmd/file/file_save) |
| 4100 | `EEID_FILE_SAVE_AS` | [\[名前を付けて保存\] コマンド](../../cmd/file/file_save_as) |
| 4101 | `EEID_FILE_SAVE_ALL` | [\[すべて保存\] コマンド](../../cmd/file/file_save_all) |
| 4102 | `EEID_FILE_SAVE_ANSI` | [\[システム既定エンコードで保存\] コマンド](../../cmd/file/file_save_ansi) |
| 4103 | `EEID_FILE_SAVE_JIS` | [\[日本語JISで保存\] コマンド](../../cmd/file/file_save_jis) |
| 4104 | `EEID_FILE_SAVE_EUC` | [\[日本語EUCで保存\] コマンド](../../cmd/file/file_save_euc) |
| 4105 | `EEID_SAVE_AS_CRLF` | [\[CR+LFで保存\] コマンド](../../cmd/file/save_as_crlf) |
| 4106 | `EEID_SAVE_AS_CR` | [\[CRのみで保存\] コマンド](../../cmd/file/save_as_cr) |
| 4107 | `EEID_SAVE_AS_LF` | [\[LFのみで保存\] コマンド](../../cmd/file/save_as_lf) |
| 4109 | `EEID_FILE_RELOAD` | [\[同じエンコードで読み直し\] コマンド](../../cmd/file/file_reload) |
| 4110 | `EEID_FILE_RELOAD_ANSI` | [\[システム既定エンコードで読み直し\] コマンド](../../cmd/file/file_reload_ansi) |
| 4111 | `EEID_FILE_RELOAD_JIS` | [\[日本語JISで読み直し\] コマンド](../../cmd/file/file_reload_jis) |
| 4112 | `EEID_FILE_RELOAD_EUC` | [\[日本語EUCで読み直し\] コマンド](../../cmd/file/file_reload_euc) |
| 4114 | `EEID_FILE_PRINT` | [\[印刷\] コマンド](../../cmd/file/file_print) |
| 4115 | `EEID_FILE_PRINT_DIRECT` | [\[すぐに印刷\] コマンド](../../cmd/file/file_print_direct) |
| 4116 | `EEID_FILE_SAVE_EXIT` | [\[保存して閉じる\] コマンド](../../cmd/file/file_save_exit) |
| 4117 | `EEID_APP_EXIT` | [\[閉じる\] コマンド](../../cmd/file/app_exit) |
| 4118 | `EEID_SAVE_EXIT_ALL` | [\[すべて保存して閉じる\] コマンド](../../cmd/file/save_exit_all) |
| 4119 | `EEID_EXIT_ALL` | [\[すべて閉じる\] コマンド](../../cmd/file/exit_all) |
| 4120 | `EEID_APP_QUIT` | [\[保存しないで閉じる\] コマンド](../../cmd/file/app_quit) |
| 4121 | `EEID_NEW_TRAY_ICON` | [\[トレイ アイコンを表示\] コマンド {{win}}](../../cmd/file/new_tray_icon) |
| 4123 | `EEID_FILE_NEW_PASTE` | [\[新規作成して貼り付け\] コマンド](../../cmd/file/file_new_paste) |
| 4252 | `EEID_FILE_SAVE_RENAME` | [\[名前を変更\] コマンド](../../cmd/file/file_save_rename) |
| 4254 | `EEID_FILE_SAVE_UNICODE` | [\[UTF-16LEで保存\] コマンド](../../cmd/file/file_save_unicode) |
| 4255 | `EEID_FILE_SAVE_UTF8` | [\[UTF-8で保存\] コマンド](../../cmd/file/file_save_utf8) |
| 4256 | `EEID_FILE_SAVE_UTF7` | [\[UTF-7で保存\] コマンド](../../cmd/file/file_save_utf7) |
| 4257 | `EEID_FILE_RELOAD_UNICODE` | [\[UTF-16LEで読み直し\] コマンド](../../cmd/file/file_reload_unicode) |
| 4258 | `EEID_FILE_RELOAD_UTF8` | [\[UTF-8で読み直し\] コマンド](../../cmd/file/file_reload_utf8) |
| 4259 | `EEID_FILE_RELOAD_UTF7` | [\[UTF-7で読み直し\] コマンド](../../cmd/file/file_reload_utf7) |
| 4260 | `EEID_FILE_SAVE_UNICODE_BIGENDIAN` | [\[UTF-16BEで保存\] コマンド](../../cmd/file/file_save_unicode_bigendian) |
| 4261 | `EEID_FILE_RELOAD_UNICODE_BIGENDIAN` | [\[UTF-16BEで読み直し\] コマンド](../../cmd/file/file_reload_unicode_bigendian) |
| 4263 | `EEID_FILE_RELOAD_932` | [\[日本語Shift JISで読み直し\] コマンド](../../cmd/file/file_reload_932) |
| 4265 | `EEID_FILE_SAVE_932` | [\[日本語Shift JISで保存\] コマンド](../../cmd/file/file_save_932) |
| 4271 | `EEID_NEW_PASTE_PREFIX` | [\[新規作成して引用付き貼り付け\] コマンド](../../cmd/file/file_new_paste_prefix) |
| 4272 | `EEID_NEW_PASTE_PREFIX_RETURN` | [\[新規作成して引用と改行コード付き貼り付け\] コマンド](../../cmd/file/file_new_paste_prefix_return) |
| 4279 | `EEID_FILE_RELOAD_DETECT_ALL` | [\[自動検出で読み直し\] コマンド](../../cmd/file/file_reload_detect_all) |
| 4281 | `EEID_NEW_CONFIG_POPUP` | [\[新規作成 (ポップアップ メニュー)\] コマンド](../../cmd/file/new_config_popup) |
| 4283 | `EEID_RELOAD_POPUP` | [\[読み直し (ポップアップ メニュー)\] コマンド](../../cmd/file/reload_popup) |
| 4286 | `EEID_PRINT_PREVIEW` | [\[印刷プレビュー\] コマンド](../../cmd/file/print_preview) |
| 4326 | `EEID_COPY_FILE_PATH` | [\[パスのコピー\] コマンド](../../cmd/file/copy_file_path) |
| 4327 | `EEID_COPY_FILE_DIR` | [\[フォルダー パスのコピー\] コマンド](../../cmd/file/copy_file_dir) |
| 4329 | `EEID_LOAD_WORKSPACE` | [\[既定のワークスペースを復元\] コマンド](../../cmd/file/load_workspace) |
| 4330 | `EEID_SAVE_WORKSPACE` | [\[既定のワークスペースを保存\] コマンド](../../cmd/file/save_workspace) |
| 4331 | `EEID_SAVE_WORKSPACE_EXIT_ALL` | [\[ワークスペースを保存してすべて保存して閉じる\] コマンド](../../cmd/file/save_workspace_exit_all) |
| 4332 | `EEID_SAVE_WORKSPACE_QUIT_ALL` | [\[ワークスペースを保存してすべて閉じる\] コマンド](../../cmd/file/save_workspace_quit_all) |
| 4363 | `EEID_QUIT_ALL` | [\[すべて保存しないで閉じる\] コマンド](../../cmd/file/quit_all) |
| 4384 | `EEID_CLOSE_ALL_OTHERS` | [\[他をすべて閉じる\] コマンド](../../cmd/file/close_all_others) |
| 4438 | `EEID_FILE_RELOAD_BINARY` | [\[バイナリ(アスキー表示)で読み直し\] コマンド](../../cmd/file/file_reload_binary) |
| 4439 | `EEID_FILE_RELOAD_HEX` | [\[バイナリ(16進数表示)で読み直し\] コマンド](../../cmd/file/file_reload_hex) |
| 4440 | `EEID_FILE_SAVE_BINARY` | [\[バイナリ(アスキー表示)で保存\] コマンド](../../cmd/file/file_save_binary) |
| 4441 | `EEID_FILE_SAVE_HEX` | [\[バイナリ(16進数表示)で保存\] コマンド](../../cmd/file/file_save_hex) |
| 4450 | `EEID_ERASE_WORKSPACE` | [\[既定のワークスペースを消去\] コマンド](../../cmd/file/erase_workspace) |
| 4483 | `EEID_SAVE_UTF16LE_SIGN` | [\[UTF-16LE(BOM付き)で保存\] コマンド](../../cmd/file/save_utf16le_sign) |
| 4484 | `EEID_SAVE_UTF16LE_NOSIGN` | [\[UTF-16LE(BOMなし)で保存\] コマンド](../../cmd/file/save_utf16le_nosign) |
| 4485 | `EEID_SAVE_UTF16BE_SIGN` | [\[UTF-16BE(BOM付き)で保存\] コマンド](../../cmd/file/save_utf16be_sign) |
| 4486 | `EEID_SAVE_UTF16BE_NOSIGN` | [\[UTF-16BE(BOMなし)で保存\] コマンド](../../cmd/file/save_utf16be_nosign) |
| 4487 | `EEID_SAVE_UTF8_SIGN` | [\[UTF-8(BOM付き)で保存\] コマンド](../../cmd/file/save_utf8_sign) |
| 4488 | `EEID_SAVE_UTF8_NOSIGN` | [\[UTF-8(BOMなし)で保存\] コマンド](../../cmd/file/save_utf8_nosign) |
| 4583 | `EEID_MOST_RECENT_CLOSED_FILE` | [\[最も最近閉じたファイル\] コマンド](../../cmd/file/most_recent_closed_file) |
| 4609–4672 | `EEID_FILE_MRU_FILE1 ... + 63` | [\[最近使ったファイルの一覧\] コマンド](../../cmd/file/file_mru_file1) |
| 4800–4863 | `EEID_RECENT_CLOSED_FILE1 ... + 63` | [\[最近閉じたファイル\] コマンド](../../cmd/file/recent_closed_file1) |
| 4992–5055 | `EEID_FILE_MRU_FOLDER1 ... + 63` | [\[最近使ったフォルダーの一覧\] コマンド](../../cmd/file/file_mru_folder1) |
| 6656–6911 | `EEID_FILE_RELOAD_DEFINED ... + 255` | [\[読み直しエンコードの一覧 (複数メニュー)\] コマンド](../../cmd/file/file_reload_defined) |
| 7168–7423 | `EEID_FILE_NEW_CONFIG ... + 255` | [\[指定した構成で新規作成の一覧\] コマンド](../../cmd/file/file_new_config) |
| 7680–7935 | `EEID_FILE_SAVE_DEFINED ... + 255` | [\[保存エンコードの一覧\] コマンド](../../cmd/file/file_save_defined) |
| 22784–22847 | `EEID_WORKSPACE_RECENT_FILE1 ... + 63` | [\[最近のワークスペース\] コマンド](../../cmd/file/workspace_recent_file1) |
| 23246 | `EEID_CLOSE_TAB` | [\[タブを閉じる\] コマンド](../../cmd/file/close_tab) |
| 23250 | `EEID_ADD_TO_FAVORITES` | [\[お気に入りに追加\] コマンド](../../cmd/file/add_to_favorites) |
| 23279 | `EEID_FILE_VERIFY` | [\[検証\] コマンド](../../cmd/file/file_verify) |
| 23291 | `EEID_FAST_VIEW_SAVE_DIFF` | [\[差分を保存\] コマンド](../../cmd/file/fast_view_save_diff) |
| 23292 | `EEID_FAST_VIEW_LOAD_DIFF` | [\[差分を読み込む\] コマンド](../../cmd/file/fast_view_load_diff) |
| 23293 | `EEID_FAST_VIEW_DISCARD_DIFF` | [\[差分を破棄\] コマンド](../../cmd/file/fast_view_discard_diff) |
| 28928 | `EEID_FAVORITE_FILE1` | [\[お気に入りファイル\] コマンド](../../cmd/file/favorite_file1) |

## \[編集\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3846 | `EEID_REPEAT_LAST_COMMAND` | [\[最後のコマンドの繰り返し\] コマンド](../../cmd/edit/repeat_last_command) |
| 3848 | `EEID_SELECT_BEGIN_LINES` | [\[行の最初を選択\] コマンド](../../cmd/edit/select_begin_lines) |
| 3849 | `EEID_SELECT_END_LINES` | [\[行の最後を選択\] コマンド](../../cmd/edit/select_end_lines) |
| 3850 | `EEID_SWITCH_START_END_SELECT` | [\[選択開始位置と終了位置を切り替える\] コマンド](../../cmd/edit/switch_start_end_select) |
| 3858 | `EEID_MOVE_LINE_UP` | [\[1行上へ移動\] コマンド](../../cmd/edit/move_line_up) |
| 3859 | `EEID_MOVE_LINE_DOWN` | [\[1行下へ移動\] コマンド](../../cmd/edit/move_line_down) |
| 3879 | `EEID_OUTLINE_SYNC_BAR_TO_GUIDE` | [\[アウトライン バーとアウトライン ガイドを同期する\] コマンド](../../cmd/edit/outline_sync_bar_to_guide) |
| 3889 | `EEID_VERTICAL_SELECTION` | [\[垂直選択\] コマンド](../../cmd/edit/vertical_selection) |
| 3929 | `EEID_FILTER_WORD` | [\[選択テキストまたはカーソル位置の単語でフィルター\] コマンド](../../cmd/edit/filter_word) |
| 3947 | `EEID_CLEAR_VISIT_HISTORY` | [\[表示済みリンクの履歴をクリア\] コマンド](../../cmd/edit/clear_visit_history) |
| 3961 | `EEID_DELETE_COMPLETE` | [\[完全に削除\] コマンド](../../cmd/edit/delete_complete) |
| 3962 | `EEID_DELETE_COLUMN` | [\[列の削除\] コマンド](../../cmd/edit/delete_column) |
| 3963 | `EEID_CUT_COLUMN` | [\[列の切り取り\] コマンド](../../cmd/edit/cut_column) |
| 3964 | `EEID_COPY_COLUMN` | [\[列のコピー\] コマンド](../../cmd/edit/copy_column) |
| 3974 | `EEID_FILTER_OUT_WORD` | [\[フィルター除外\] コマンド](../../cmd/edit/filter_out_word) |
| 3979 | `EEID_AUTO_COPY` | [\[自動コピー\] コマンド](../../cmd/edit/auto_copy) |
| 3980 | `EEID_UNDO_ALL` | [\[すべて元に戻す\] コマンド](../../cmd/edit/undo_all) |
| 3981 | `EEID_REDO_ALL` | [\[すべてやり直し\] コマンド](../../cmd/edit/redo_all) |
| 3982 | `EEID_UNDO_HISTORY` | [\[元に戻す/やり直しの履歴\] コマンド](../../cmd/edit/undo_history) |
| 3983 | `EEID_FILTER_COLUMN` | [\[列でフィルター\] コマンド](../../cmd/edit/filter_column) |
| 3990 | `EEID_CSV_VALIDATE` | [\[構文チェック\] コマンド](../../cmd/edit/csv_validate) |
| 3994 | `EEID_MOVE_COLUMN_RIGHT` | [\[1列右へ移動\] コマンド](../../cmd/edit/move_column_right) |
| 3995 | `EEID_MOVE_COLUMN_LEFT` | [\[1列左へ移動\] コマンド](../../cmd/edit/move_column_left) |
| 4012 | `EEID_FILTER_OUT_COLUMN` | [\[列でフィルター除外\] コマンド](../../cmd/edit/filter_out_column) |
| 4025 | `EEID_BOX_EXTEND_RIGHT` | [\[箱型選択範囲を1文字右へ\] コマンド](../../cmd/edit/box_extend_right) |
| 4026 | `EEID_BOX_EXTEND_LEFT` | [\[箱型選択範囲を1文字左へ\] コマンド](../../cmd/edit/box_extend_left) |
| 4027 | `EEID_BOX_EXTEND_UP` | [\[箱型選択範囲を1行上へ\] コマンド](../../cmd/edit/box_extend_up) |
| 4028 | `EEID_BOX_EXTEND_DOWN` | [\[箱型選択範囲を1行下へ\] コマンド](../../cmd/edit/box_extend_down) |
| 4030 | `EEID_CANCEL_TOP_SEL` | [\[複数選択から一番上の選択を解除\] コマンド](../../cmd/edit/cancel_top_sel) |
| 4031 | `EEID_CANCEL_BOTTOM_SEL` | [\[複数選択から一番下の選択を解除\] コマンド](../../cmd/edit/cancel_bottom_sel) |
| 4045 | `EEID_CLIPBOARD_HISTORY` | [\[クリップボードの履歴を表示\] コマンド](../../cmd/edit/clipboard_history) |
| 4063 | `EEID_CLEAR_UNDO_REDO_HISTORY` | [\[元に戻す/やり直しの履歴をすべてクリア\] コマンド](../../cmd/edit/clear_undo_redo_history) |
| 4065 | `EEID_INVERT_SELECTION` | [\[選択範囲を反転\] コマンド](../../cmd/edit/invert_selection) |
| 4071 | `EEID_PASTE_HTML` | [\[HTMLで貼り付け\] コマンド](../../cmd/edit/paste_html) |
| 4075 | `EEID_REPEAT_STEPS` | [\[ステップの繰り返し\] コマンド](../../cmd/edit/repeat_steps) |
| 4113 | `EEID_READ_ONLY` | [\[書き換え禁止\] コマンド](../../cmd/edit/read_only) |
| 4124 | `EEID_EDIT_UNDO` | [\[元に戻す\] コマンド](../../cmd/edit/edit_undo) |
| 4125 | `EEID_EDIT_REDO` | [\[やり直し\] コマンド](../../cmd/edit/edit_redo) |
| 4126 | `EEID_EDIT_CUT` | [\[切り取り\] コマンド](../../cmd/edit/edit_cut) |
| 4127 | `EEID_EDIT_COPY` | [\[コピー\] コマンド](../../cmd/edit/edit_copy) |
| 4128 | `EEID_EDIT_COPY_DESELECT` | [\[コピーして選択解除\] コマンド](../../cmd/edit/edit_copy_deselect) |
| 4129 | `EEID_EDIT_PASTE` | [\[貼り付け\] コマンド](../../cmd/edit/edit_paste) |
| 4130 | `EEID_EDIT_COPY_PREFIX` | [\[引用付きコピー\] コマンド](../../cmd/edit/edit_copy_prefix) |
| 4131 | `EEID_EDIT_COPY_PREFIX_DESELECT` | [\[引用付きコピーして選択解除\] コマンド](../../cmd/edit/edit_copy_prefix_deselect) |
| 4132 | `EEID_PASTE_PREFIX` | [\[引用付き貼り付け\] コマンド](../../cmd/edit/paste_prefix) |
| 4133 | `EEID_PASTE_RETURN` | [\[改行コード付き貼り付け\] コマンド](../../cmd/edit/paste_return) |
| 4134 | `EEID_PASTE_PREFIX_RETURN` | [\[引用と改行コード付き貼り付け\] コマンド](../../cmd/edit/paste_prefix_return) |
| 4135 | `EEID_DELETE` | [\[削除\] コマンド](../../cmd/edit/delete) |
| 4136 | `EEID_EDIT_SELECT_ALL` | [\[すべて選択\] コマンド](../../cmd/edit/edit_select_all) |
| 4139 | `EEID_JUMP` | [\[ジャンプ\] コマンド](../../cmd/edit/jump) |
| 4140 | `EEID_EDIT_COPY_LINK` | [\[リンクをコピー\] コマンド](../../cmd/edit/edit_copy_link) |
| 4141 | `EEID_LINK_OPEN` | [\[リンクを開く\] コマンド](../../cmd/edit/link_open) |
| 4147 | `EEID_TAG_JUMP` | [\[タグ ジャンプ\] コマンド](../../cmd/edit/tag_jump) |
| 4148 | `EEID_CONVERT` | [\[半角/全角変換\] コマンド](../../cmd/edit/convert) |
| 4153 | `EEID_SELECT_CHAR` | [\[文字選択を開始\] コマンド](../../cmd/edit/select_char) |
| 4154 | `EEID_SELECT_LINE` | [\[行選択を開始\] コマンド](../../cmd/edit/select_line) |
| 4155 | `EEID_SELECT_BOX` | [\[箱型選択を開始\] コマンド](../../cmd/edit/select_box) |
| 4156 | `EEID_RIGHT` | [\[1文字右へ\] コマンド](../../cmd/edit/right) |
| 4157 | `EEID_LEFT` | [\[1文字左へ\] コマンド](../../cmd/edit/left) |
| 4158 | `EEID_RIGHT_WORD` | [\[1単語右へ\] コマンド](../../cmd/edit/right_word) |
| 4159 | `EEID_LEFT_WORD` | [\[1単語左へ\] コマンド](../../cmd/edit/left_word) |
| 4160 | `EEID_UP` | [\[1行上へ\] コマンド](../../cmd/edit/up) |
| 4161 | `EEID_DOWN` | [\[1行下へ\] コマンド](../../cmd/edit/down) |
| 4162 | `EEID_PAGEUP` | [\[1ページ上へ\] コマンド](../../cmd/edit/pageup) |
| 4163 | `EEID_PAGEDOWN` | [\[1ページ下へ\] コマンド](../../cmd/edit/pagedown) |
| 4164 | `EEID_HOME` | [\[行頭へ\] コマンド](../../cmd/edit/home) |
| 4165 | `EEID_LOGICAL_HOME` | [\[論理行の行頭へ\] コマンド](../../cmd/edit/logical_home) |
| 4166 | `EEID_END` | [\[行末へ\] コマンド](../../cmd/edit/end) |
| 4167 | `EEID_LOGICAL_END` | [\[論理行の行末へ\] コマンド](../../cmd/edit/logical_end) |
| 4168 | `EEID_TOP` | [\[文頭へ\] コマンド](../../cmd/edit/top) |
| 4169 | `EEID_BOTTOM` | [\[文末へ\] コマンド](../../cmd/edit/bottom) |
| 4172 | `EEID_SHIFT_RIGHT` | [\[選択範囲を1文字右へ\] コマンド](../../cmd/edit/shift_right) |
| 4173 | `EEID_SHIFT_LEFT` | [\[選択範囲を1文字左へ\] コマンド](../../cmd/edit/shift_left) |
| 4174 | `EEID_SHIFT_RIGHT_WORD` | [\[選択範囲を1単語右へ\] コマンド](../../cmd/edit/shift_right_word) |
| 4175 | `EEID_SHIFT_LEFT_WORD` | [\[選択範囲を1単語左へ\] コマンド](../../cmd/edit/shift_left_word) |
| 4176 | `EEID_SHIFT_UP` | [\[選択範囲を1行上へ\] コマンド](../../cmd/edit/shift_up) |
| 4177 | `EEID_SHIFT_DOWN` | [\[選択範囲を1行下へ\] コマンド](../../cmd/edit/shift_down) |
| 4178 | `EEID_SHIFT_PAGEUP` | [\[選択範囲を1ページ上へ\] コマンド](../../cmd/edit/shift_pageup) |
| 4179 | `EEID_SHIFT_PAGEDOWN` | [\[選択範囲を1ページ下へ\] コマンド](../../cmd/edit/shift_pagedown) |
| 4180 | `EEID_SHIFT_HOME` | [\[選択範囲を行頭へ\] コマンド](../../cmd/edit/shift_home) |
| 4181 | `EEID_SHIFT_LOGICAL_HOME` | [\[選択範囲を論理行の行頭へ\] コマンド](../../cmd/edit/shift_logical_home) |
| 4182 | `EEID_SHIFT_END` | [\[選択範囲を行末へ\] コマンド](../../cmd/edit/shift_end) |
| 4183 | `EEID_SHIFT_LOGICAL_END` | [\[選択範囲を論理行の行末へ\] コマンド](../../cmd/edit/shift_logical_end) |
| 4184 | `EEID_SHIFT_TOP` | [\[選択範囲を文頭へ\] コマンド](../../cmd/edit/shift_top) |
| 4185 | `EEID_SHIFT_BOTTOM` | [\[選択範囲を文末へ\] コマンド](../../cmd/edit/shift_bottom) |
| 4186 | `EEID_BACK` | [\[左を1文字削除\] コマンド](../../cmd/edit/back) |
| 4187 | `EEID_ESCAPE` | [\[選択のキャンセル\] コマンド](../../cmd/edit/escape) |
| 4188 | `EEID_TAB` | [\[タブ挿入/インデント\] コマンド](../../cmd/edit/tab) |
| 4189 | `EEID_SHIFT_TAB` | [\[タブの左移動/逆インデント\] コマンド](../../cmd/edit/shift_tab) |
| 4190 | `EEID_DELETE_LINE` | [\[行の削除\] コマンド](../../cmd/edit/delete_line) |
| 4191 | `EEID_DELETE_RIGHT_LINE` | [\[行右削除\] コマンド](../../cmd/edit/delete_right_line) |
| 4192 | `EEID_EDIT_COPY_LINE` | [\[行のコピー\] コマンド](../../cmd/edit/edit_copy_line) |
| 4193 | `EEID_EDIT_CUT_LINE` | [\[行の切り取り\] コマンド](../../cmd/edit/edit_cut_line) |
| 4194 | `EEID_DELETE_WORD` | [\[単語の削除\] コマンド](../../cmd/edit/delete_word) |
| 4198 | `EEID_TOGGLE_IME` | [\[IMEオン/オフ\] コマンド {{win}}](../../cmd/edit/toggle_ime) |
| 4251 | `EEID_SELECT_WORD` | [\[単語を選択\] コマンド](../../cmd/edit/select_word) |
| 4253 | `EEID_TAB_TO_SPACE` | [\[文書全体のタブを空白に変換\] コマンド](../../cmd/edit/tab_to_space) |
| 4262 | `EEID_EDIT_PASTE_ANSI` | [\[システム既定エンコードで貼り付け\] コマンド](../../cmd/edit/edit_paste_ansi) |
| 4268 | `EEID_NEXT_LOGICAL_LINE` | [\[次の論理行\] コマンド](../../cmd/edit/next_logical_line) |
| 4269 | `EEID_PREV_LOGICAL_LINE` | [\[前の論理行\] コマンド](../../cmd/edit/prev_logical_line) |
| 4275 | `EEID_DELETE_RIGHT_WORD` | [\[単語右削除\] コマンド](../../cmd/edit/delete_right_word) |
| 4276 | `EEID_NEXT_PAREN` | [\[対応する括弧へ\] コマンド](../../cmd/edit/next_paren) |
| 4277 | `EEID_SHIFT_NEXT_PAREN` | [\[選択範囲を対応する括弧へ\] コマンド](../../cmd/edit/shift_next_paren) |
| 4278 | `EEID_TRIM_RIGHT` | [\[行末の空白を削除\] コマンド](../../cmd/edit/trim_right) |
| 4280 | `EEID_DELETE_LEFT_WORD` | [\[単語左削除\] コマンド](../../cmd/edit/delete_left_word) |
| 4292 | `EEID_WINDOW_TOP` | [\[ウィンドウの上へ\] コマンド](../../cmd/edit/window_top) |
| 4293 | `EEID_WINDOW_BOTTOM` | [\[ウィンドウの下へ\] コマンド](../../cmd/edit/window_bottom) |
| 4294 | `EEID_WINDOW_RIGHT` | [\[ウィンドウの右へ\] コマンド](../../cmd/edit/window_right) |
| 4295 | `EEID_WINDOW_LEFT` | [\[ウィンドウの左へ\] コマンド](../../cmd/edit/window_left) |
| 4296 | `EEID_HOME_TEXT` | [\[行頭またはテキスト開始へ\] コマンド](../../cmd/edit/home_text) |
| 4297 | `EEID_SHIFT_HOME_TEXT` | [\[選択範囲を行頭またはテキスト開始へ\] コマンド](../../cmd/edit/shift_home_text) |
| 4302 | `EEID_DELETE_LEFT_LINE` | [\[行左削除\] コマンド](../../cmd/edit/delete_left_line) |
| 4333 | `EEID_LOGICAL_HOME_TEXT` | [\[論理行の行頭またはテキスト開始へ\] コマンド](../../cmd/edit/logical_home_text) |
| 4334 | `EEID_SHIFT_LOGICAL_HOME_TEXT` | [\[選択範囲を論理行の行頭またはテキスト開始へ\] コマンド](../../cmd/edit/shift_logical_home_text) |
| 4345 | `EEID_MOVE_LAST_EDIT` | [\[最後に編集した位置へ移動\] コマンド](../../cmd/edit/move_last_edit) |
| 4355 | `EEID_SPACE_TO_TAB` | [\[文書全体の空白をタブに変換\] コマンド](../../cmd/edit/space_to_tab) |
| 4410 | `EEID_OUTLINE_COLLAPSE_ALL` | [\[すべて縮小\] コマンド](../../cmd/edit/outline_collapse_all) |
| 4411 | `EEID_OUTLINE_EXPAND_ALL` | [\[すべて展開\] コマンド](../../cmd/edit/outline_expand_all) |
| 4412 | `EEID_OUTLINE_TOGGLE_LINE` | [\[行を展開/縮小\] コマンド](../../cmd/edit/outline_toggle_line) |
| 4413 | `EEID_OUTLINE_COLLAPSE_LINE` | [\[行を縮小\] コマンド](../../cmd/edit/outline_collapse_line) |
| 4414 | `EEID_OUTLINE_EXPAND_LINE` | [\[行を展開\] コマンド](../../cmd/edit/outline_expand_line) |
| 4415 | `EEID_OUTLINE_NEXT_NODE` | [\[次のノードへ\] コマンド](../../cmd/edit/outline_next_node) |
| 4416 | `EEID_OUTLINE_PREV_NODE` | [\[前のノードへ\] コマンド](../../cmd/edit/outline_prev_node) |
| 4417 | `EEID_SHIFT_NEXT_NODE` | [\[選択範囲を次のノードへ\] コマンド](../../cmd/edit/shift_next_node) |
| 4418 | `EEID_SHIFT_PREV_NODE` | [\[選択範囲を前のノードへ\] コマンド](../../cmd/edit/shift_prev_node) |
| 4419 | `EEID_RESTORE_DELETED` | [\[削除した文字列を復元\] コマンド](../../cmd/edit/restore_deleted) |
| 4437 | `EEID_SELECT_LOGICAL_LINE` | [\[論理行選択を開始\] コマンド](../../cmd/edit/select_logical_line) |
| 4442 | `EEID_JUMP_NEXT` | [\[次へジャンプ\] コマンド](../../cmd/edit/jump_next) |
| 4443 | `EEID_JUMP_PREV` | [\[前へジャンプ\] コマンド](../../cmd/edit/jump_prev) |
| 4444 | `EEID_EDIT_CUT_SEL` | [\[選択範囲を切り取り\] コマンド](../../cmd/edit/edit_cut_sel) |
| 4445 | `EEID_EDIT_COPY_SEL` | [\[選択範囲をコピー\] コマンド](../../cmd/edit/edit_copy_sel) |
| 4454 | `EEID_PASTE_HISTORY` | [\[クリップボード リングの回転\] コマンド](../../cmd/edit/paste_history) |
| 4456 | `EEID_NARROWING_TOGGLE` | [\[部分編集の設定/解除\] コマンド](../../cmd/edit/narrowing_toggle) |
| 4457 | `EEID_NARROWING_ON` | [\[部分編集の設定\] コマンド](../../cmd/edit/narrowing_on) |
| 4458 | `EEID_NARROWING_OFF` | [\[部分編集の解除\] コマンド](../../cmd/edit/narrowing_off) |
| 4473 | `EEID_VERTICAL_MODE` | [\[固定箱型選択\] コマンド](../../cmd/edit/vertical_mode) |
| 4512 | `EEID_SPELL_TOGGLE` | [\[スペル チェック\] コマンド](../../cmd/edit/spell_toggle) |
| 4513 | `EEID_SPELL_QUOTE` | [\[引用マークで始まる行のスペル チェック\] コマンド](../../cmd/edit/spell_quote) |
| 4514 | `EEID_SPELL_SINGLE_QUOTES` | [\[1重引用符で囲まれた文字列のスペル チェック\] コマンド](../../cmd/edit/spell_single_quotes) |
| 4515 | `EEID_SPELL_DOUBLE_QUOTES` | [\[2重引用符で囲まれた文字列のスペル チェック\] コマンド](../../cmd/edit/spell_double_quotes) |
| 4516 | `EEID_SPELL_COMMENTS` | [\[コメントのスペル チェック\] コマンド](../../cmd/edit/spell_comments) |
| 4517 | `EEID_SPELL_SCRIPT` | [\[スクリプトのスペル チェック\] コマンド](../../cmd/edit/spell_script) |
| 4518 | `EEID_SPELL_TAGS` | [\[タグのスペル チェック\] コマンド](../../cmd/edit/spell_tags) |
| 4519 | `EEID_SPELL_HILITE` | [\[強調文字列のスペル チェック\] コマンド](../../cmd/edit/spell_hilite) |
| 4520 | `EEID_SPELL_HYPERLINK` | [\[ハイパーリンクのスペル チェック\] コマンド](../../cmd/edit/spell_hyperlink) |
| 4521 | `EEID_SPELL_REST` | [\[残りの文書のスペル チェック\] コマンド](../../cmd/edit/spell_rest) |
| 4522 | `EEID_SPELL_ALL` | [\[すべてのスペル チェック\] コマンド](../../cmd/edit/spell_all) |
| 4554 | `EEID_SPELL_NEXT` | [\[次のスペル ミス\] コマンド](../../cmd/edit/spell_next) |
| 4555 | `EEID_SPELL_PREV` | [\[前のスペル ミス\] コマンド](../../cmd/edit/spell_prev) |
| 4560 | `EEID_ADD_TO_MARKERS` | [\[マーカーに追加\] コマンド](../../cmd/edit/add_to_markers) |
| 4591 | `EEID_ADD_REMOVE_MARKER` | [\[マーカーに追加/削除\] コマンド](../../cmd/edit/add_remove_markers) |
| 4597 | `EEID_CARET_BACK` | [\[戻る\] コマンド](../../cmd/edit/caret_back) |
| 4598 | `EEID_CARET_FORWARD` | [\[進む\] コマンド](../../cmd/edit/caret_forward) |
| 4601 | `EEID_NEXT_TAG` | [\[対応するタグへ\] コマンド](../../cmd/edit/next_tag) |
| 4602 | `EEID_SHIFT_NEXT_TAG` | [\[選択範囲を対応するタグへ\] コマンド](../../cmd/edit/shift_next_tag) |
| 8768–8799 | `EEID_SPELL_SUGGEST ... + 31` | [\[スペル チェックの提案\] コマンド](../../cmd/edit/spell_suggest) |
| 8832 | `EEID_OUTLINE_LEVEL_2` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8833 | `EEID_OUTLINE_LEVEL_3` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8834 | `EEID_OUTLINE_LEVEL_4` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8835 | `EEID_OUTLINE_LEVEL_5` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8836 | `EEID_OUTLINE_LEVEL_6` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8837 | `EEID_OUTLINE_LEVEL_7` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8838 | `EEID_OUTLINE_LEVEL_8` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8839 | `EEID_OUTLINE_LEVEL_9` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8840 | `EEID_OUTLINE_LEVEL_10` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8841 | `EEID_OUTLINE_LEVEL_11` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8842 | `EEID_OUTLINE_LEVEL_12` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8843 | `EEID_OUTLINE_LEVEL_13` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8844 | `EEID_OUTLINE_LEVEL_14` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8845 | `EEID_OUTLINE_LEVEL_15` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 8846 | `EEID_OUTLINE_LEVEL_16` | [\[レベル2-16\] コマンド](../../cmd/edit/outline_level) |
| 22016–22271 | `EEID_SELECT_DICTIONARY ... + 255` | [\[辞書\] コマンド](../../cmd/edit/spell_dictionary) |
| 22848–22911 | `EEID_UNDO_RECENT ... + 63` | [\[最近を元に戻す (複数項目)\] コマンド](../../cmd/edit/undo_recent) |
| 22912–22975 | `EEID_REDO_RECENT ... + 63` | [\[最近のやり直し (複数項目)\] コマンド](../../cmd/edit/redo_recent) |
| 23255 | `EEID_MARKDOWN_VIEW` | [\[Markdown デザイン ビュー\] コマンド](../../cmd/edit/markdown_view) |
| 23256 | `EEID_MARKDOWN_PARAGRAPH` | [\[段落\] コマンド](../../cmd/edit/markdown_paragraph) |
| 23257 | `EEID_MARKDOWN_HEADING1` | [\[見出し1\] コマンド](../../cmd/edit/markdown_heading1) |
| 23258 | `EEID_MARKDOWN_HEADING2` | [\[見出し2\] コマンド](../../cmd/edit/markdown_heading2) |
| 23259 | `EEID_MARKDOWN_HEADING3` | [\[見出し3\] コマンド](../../cmd/edit/markdown_heading3) |
| 23260 | `EEID_MARKDOWN_HEADING4` | [\[見出し4\] コマンド](../../cmd/edit/markdown_heading4) |
| 23261 | `EEID_MARKDOWN_HEADING5` | [\[見出し5\] コマンド](../../cmd/edit/markdown_heading5) |
| 23262 | `EEID_MARKDOWN_HEADING6` | [\[見出し6\] コマンド](../../cmd/edit/markdown_heading6) |
| 23263 | `EEID_MARKDOWN_BLOCKQUOTE` | [\[ブロック引用\] コマンド](../../cmd/edit/markdown_blockquote) |
| 23264 | `EEID_MARKDOWN_CODEBLOCK` | [\[コード ブロック\] コマンド](../../cmd/edit/markdown_codeblock) |
| 23265 | `EEID_MARKDOWN_NUMBERING` | [\[段落番号\] コマンド](../../cmd/edit/markdown_numbering) |
| 23266 | `EEID_MARKDOWN_BULLETS` | [\[箇条書き\] コマンド](../../cmd/edit/markdown_bullets) |
| 23267 | `EEID_MARKDOWN_HR` | [\[水平線\] コマンド](../../cmd/edit/markdown_hr) |
| 23268 | `EEID_MARKDOWN_LINE_BREAK` | [\[改行\] コマンド](../../cmd/edit/markdown_line_break) |
| 23269 | `EEID_MARKDOWN_BOLD` | [\[太字\] コマンド](../../cmd/edit/markdown_bold) |
| 23270 | `EEID_MARKDOWN_ITALIC` | [\[斜体\] コマンド](../../cmd/edit/markdown_italic) |
| 23271 | `EEID_MARKDOWN_HYPERLINK` | [\[ハイパーリンク\] コマンド](../../cmd/edit/markdown_hyperlink) |
| 23272 | `EEID_MARKDOWN_REMOVE_HYPERLINKS` | [\[ハイパーリンクの削除\] コマンド](../../cmd/edit/markdown_remove_hyperlinks) |
| 23273 | `EEID_MARKDOWN_TABLE` | [\[表\] コマンド](../../cmd/edit/markdown_table) |
| 23275 | `EEID_MARKDOWN_PREVIEW` | [\[Markdown/HTML プレビュー\] コマンド](../../cmd/edit/markdown_preview) |
| 23276 | `EEID_MARKDOWN_CLEAR` | [\[すべての書式をクリア\] コマンド](../../cmd/edit/markdown_clear) |
| 23277 | `EEID_MARKDOWN_IMAGE` | [\[画像\] コマンド](../../cmd/edit/markdown_image) |
| 23278 | `EEID_MARKDOWN_CODE` | [\[コード\] コマンド](../../cmd/edit/markdown_code) |
| 23289 | `EEID_FAST_VIEW` | [\[高速ビュー\] コマンド](../../cmd/edit/fast_view) |

## \[挿入\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3861 | `EEID_INSERT_MACRON` | [\[マクロンを挿入\] コマンド](../../cmd/insert/insert_macron) |
| 3878 | `EEID_INSERT_TAB` | [\[タブを挿入\] コマンド](../../cmd/insert/insert_tab) |
| 3992 | `EEID_AUTO_FILL` | [\[オートフィル/オートリピート\] コマンド](../../cmd/insert/auto_fill) |
| 4108 | `EEID_FILE_INSERT` | [\[挿入\] コマンド](../../cmd/insert/file_insert) |
| 4137 | `EEID_INSERT_DATE` | [\[時刻と日付\] コマンド](../../cmd/insert/insert_date) |
| 4138 | `EEID_INSERT_DATE_TIME` | [\[日付と時刻\] コマンド](../../cmd/insert/insert_date_time) |
| 4142 | `EEID_INSERT` | [\[挿入/上書き\] コマンド](../../cmd/insert/insert) |
| 4145 | `EEID_INSERT_CR` | [\[CRのみ挿入\] コマンド](../../cmd/insert/insert_cr) |
| 4146 | `EEID_INSERT_LF` | [\[LFのみ挿入\] コマンド](../../cmd/insert/insert_lf) |
| 4195 | `EEID_LINE_OPEN_ABOVE` | [\[上に空行を挿入\] コマンド](../../cmd/insert/line_open_above) |
| 4196 | `EEID_LINE_OPEN_BELOW` | [\[下に空行を挿入\] コマンド](../../cmd/insert/line_open_below) |
| 4197 | `EEID_INSERT_CONTROL` | [\[特殊文字を入力\] コマンド](../../cmd/insert/insert_control) |
| 4274 | `EEID_INSERT_CR_LF` | [\[CR+LFを挿入\] コマンド](../../cmd/insert/insert_cr_lf) |
| 4303 | `EEID_INSERT_GRAVE` | [\[低アクセントを挿入\] コマンド](../../cmd/insert/insert_grave) |
| 4304 | `EEID_INSERT_ACUTE` | [\[鋭アクセントを挿入\] コマンド](../../cmd/insert/insert_acute) |
| 4305 | `EEID_INSERT_CIRCUMFLEX` | [\[曲折アクセントを挿入\] コマンド](../../cmd/insert/insert_circumflex) |
| 4306 | `EEID_INSERT_TILDE` | [\[ティルデを挿入\] コマンド](../../cmd/insert/insert_tilde) |
| 4307 | `EEID_INSERT_DIAERESIS` | [\[ウムラウトを挿入\] コマンド](../../cmd/insert/insert_diaeresis) |
| 4308 | `EEID_INSERT_RING_ABOVE` | [\[輪を挿入\] コマンド](../../cmd/insert/insert_ring_above) |
| 4309 | `EEID_INSERT_LIGATURE` | [\[合字を挿入\] コマンド](../../cmd/insert/insert_ligature) |
| 4310 | `EEID_INSERT_CEDILLA` | [\[セディーユを挿入\] コマンド](../../cmd/insert/insert_cedilla) |
| 4311 | `EEID_INSERT_STROKE` | [\[斜線を挿入\] コマンド](../../cmd/insert/insert_stroke) |
| 4312 | `EEID_INSERT_INVERTED_QUESTION` | [\[逆立ち疑問符を挿入\] コマンド](../../cmd/insert/insert_inverted_question) |
| 4313 | `EEID_INSERT_INVERTED_EXCLAMATION` | [\[逆立ち感嘆符を挿入\] コマンド](../../cmd/insert/insert_inverted_exclamation) |
| 4314 | `EEID_INSERT_COPYRIGHT` | [\[コピーライトを挿入\] コマンド](../../cmd/insert/insert_copyright) |
| 4315 | `EEID_INSERT_REGISTERED` | [\[登録商標を挿入\] コマンド](../../cmd/insert/insert_registered) |
| 4316 | `EEID_INSERT_TRADEMARK` | [\[商標を挿入\] コマンド](../../cmd/insert/insert_trademark) |
| 4317 | `EEID_INSERT_EURO` | [\[ユーロを挿入\] コマンド](../../cmd/insert/insert_euro) |
| 4328 | `EEID_DUPLICATE_LINE` | [\[行の2重化\] コマンド](../../cmd/insert/duplicate_line) |
| 4369 | `EEID_INSERT_CARON` | [\[キャロンを挿入\] コマンド](../../cmd/insert/insert_caron) |
| 4558 | `EEID_NUMBERING` | [\[番号\] コマンド](../../cmd/insert/numbering) |
| 4864–4927 | `EEID_FILE_MRU_INSERT1 ... + 63` | [\[最近使ったファイルの挿入用一覧\] コマンド](../../cmd/insert/file_mru_insert1) |
| 23294 | `EEID_INSERT_EMOJI` | [\[絵文字を入力\] コマンド](../../cmd/insert/insert_emoji) |
| 30208–31231 | `EEID_INSERT_SNIPPET1 ... + 1023` | [\[スニペットの挿入\] コマンド](../../cmd/insert/insert_snippet1) |

## \[変換\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3854 | `EEID_DECODE_PERCENT` | [\[パーセント エンコーディングをUnicodeに変換(現在のエンコード)\] コマンド](../../cmd/convert/decode_percent) |
| 3855 | `EEID_ENCODE_PERCENT` | [\[Unicodeをパーセント エンコーディングに変換(現在のエンコード)\] コマンド](../../cmd/convert/encode_percent) |
| 3856 | `EEID_DECODE_PERCENT_UTF8` | [\[パーセント エンコーディングをUnicodeに変換(UTF-8)\] コマンド](../../cmd/convert/decode_percent_utf8) |
| 3857 | `EEID_ENCODE_PERCENT_UTF8` | [\[Unicodeをパーセント エンコーディングに変換(UTF-8)\] コマンド](../../cmd/convert/encode_percent_utf8) |
| 3939 | `EEID_DECODE_BASE64` | [\[Base64をプレーン テキストに変換 (現在のエンコード)\] コマンド](../../cmd/convert/decode_base64) |
| 3940 | `EEID_ENCODE_BASE64` | [\[プレーン テキストをBase64に変換 (現在のエンコード)\] コマンド](../../cmd/convert/encode_base64) |
| 3941 | `EEID_DECODE_BASE64_UTF8` | [\[Base64をプレーン テキストに変換 (UTF-8)\] コマンド](../../cmd/convert/decode_base64_utf8) |
| 3942 | `EEID_ENCODE_BASE64_UTF8` | [\[プレーン テキストをBase64に変換 (UTF-8)\] コマンド](../../cmd/convert/encode_base64_utf8) |
| 3943 | `EEID_DECODE_BASE64_BINARY` | [\[Base64をバイナリ ファイルに変換\] コマンド](../../cmd/convert/decode_base64_binary) |
| 3944 | `EEID_ENCODE_BASE64_BINARY` | [\[バイナリ ファイルをBase64に変換\] コマンド](../../cmd/convert/encode_base64_binary) |
| 4015 | `EEID_SEL_TRIM_LEFT` | [\[先頭の空白を削除\] コマンド](../../cmd/convert/sel_trim_left) |
| 4016 | `EEID_SEL_TRIM_RIGHT` | [\[末尾の空白を削除\] コマンド](../../cmd/convert/sel_trim_right) |
| 4029 | `EEID_REMOVE_EMPTY_LINES` | [\[空行を削除\] コマンド](../../cmd/convert/remove_empty_lines) |
| 4053 | `EEID_UNICODE_NORM_FC` | [\[Unicode正規化形式C (正準合成)\] コマンド](../../cmd/convert/unicode_norm_fc) |
| 4054 | `EEID_UNICODE_NORM_FD` | [\[Unicode正規化形式D (正準分解)\] コマンド](../../cmd/convert/unicode_norm_fd) |
| 4055 | `EEID_UNICODE_NORM_FKC` | [\[Unicode正規化形式KC (互換合成)\] コマンド](../../cmd/convert/unicode_norm_fkc) |
| 4056 | `EEID_UNICODE_NORM_FKD` | [\[Unicode正規化形式KD (互換分解)\] コマンド](../../cmd/convert/unicode_norm_fkd) |
| 4062 | `EEID_REMOVE_EMPTY_COLUMNS` | [\[空列を削除\] コマンド](../../cmd/convert/remove_empty_columns) |
| 4143 | `EEID_INSERT_CR_WRAP` | [\[改行コードを挿入\] コマンド](../../cmd/convert/insert_cr_wrap) |
| 4144 | `EEID_DELETE_CR_WRAP` | [\[改行コードを削除\] コマンド](../../cmd/convert/delete_cr_wrap) |
| 4149 | `EEID_MAKE_UPPER` | [\[大文字に変換\] コマンド](../../cmd/convert/make_upper) |
| 4150 | `EEID_MAKE_LOWER` | [\[小文字に変換\] コマンド](../../cmd/convert/make_lower) |
| 4151 | `EEID_ZEN_TO_HAN` | [\[半角に変換\] コマンド](../../cmd/convert/zen_to_han) |
| 4152 | `EEID_HAN_TO_ZEN` | [\[全角に変換\] コマンド](../../cmd/convert/han_to_zen) |
| 4199 | `EEID_RECONVERT` | [\[再変換\] コマンド {{win}}](../../cmd/convert/reconvert) |
| 4356 | `EEID_TABIFY` | [\[選択範囲の空白をタブに変換\] コマンド](../../cmd/convert/tabify) |
| 4357 | `EEID_UNTABIFY` | [\[選択範囲のタブを空白に変換\] コマンド](../../cmd/convert/untabify) |
| 4358 | `EEID_INDENT` | [\[インデント\] コマンド](../../cmd/convert/indent) |
| 4359 | `EEID_UNINDENT` | [\[逆インデント\] コマンド](../../cmd/convert/unindent) |
| 4371 | `EEID_EDIT_COMMENT` | [\[コメント\] コマンド](../../cmd/convert/edit_comment) |
| 4372 | `EEID_EDIT_UNCOMMENT` | [\[コメント解除\] コマンド](../../cmd/convert/edit_uncomment) |
| 4378 | `EEID_JOIN_LINES` | [\[行の結合\] コマンド](../../cmd/convert/join_lines) |
| 4379 | `EEID_SPLIT_LINES` | [\[行の分割\] コマンド](../../cmd/convert/split_lines) |
| 4381 | `EEID_CAPITALIZE` | [\[単語の最初の文字を大文字に変換\] コマンド](../../cmd/convert/capitalize) |
| 4525 | `EEID_ENCODE_HTML_CHAR_REF` | [\[UnicodeをHTML/XML数値文字参照に変換\] コマンド](../../cmd/convert/encode_html_char_ref) |
| 4526 | `EEID_DECODE_HTML_CHAR_REF` | [\[HTML/XML文字参照をUnicodeに変換\] コマンド](../../cmd/convert/decode_html_char_ref) |
| 4527 | `EEID_ENCODE_UCN` | [\[UnicodeをUniversal Character Namesに変換\] コマンド](../../cmd/convert/encode_ucn) |
| 4528 | `EEID_DECODE_UCN` | [\[Universal Character NamesをUnicodeに変換\] コマンド](../../cmd/convert/decode_ucn) |
| 4563 | `EEID_ENCODE_HTML_CHAR_ENTITY_REF` | [\[UnicodeをHTML文字実体参照に変換\] コマンド](../../cmd/convert/encode_html_char_entity_ref) |
| 23244 | `EEID_FORMAT_DOCUMENT` | [\[文書のフォーマット\] コマンド](../../cmd/convert/format_document) |
| 23245 | `EEID_FORMAT_SELECTION` | [\[選択範囲のフォーマット\] コマンド {{win}}](../../cmd/convert/format_selection) |
| 23280 | `EEID_MARKDOWN_TO_HTML` | [\[MarkdownをHTMLに変換\] コマンド](../../cmd/convert/markdown_to_html) |
| 23281 | `EEID_HTML_TO_MARKDOWN` | [\[HTMLをMarkdownに変換\] コマンド](../../cmd/convert/html_to_markdown) |
| 23282 | `EEID_MARKDOWN_TO_TEXT` | [\[Markdownをプレーン テキストに変換\] コマンド](../../cmd/convert/markdown_to_text) |
| 23283 | `EEID_HTML_TO_TEXT` | [\[HTMLをプレーン テキストに変換\] コマンド](../../cmd/convert/html_to_text) |

## \[ブックマーク\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3851 | `EEID_BOOKMARK_SELECT` | [\[この文書のブックマークされた行を選択\] コマンド](../../cmd/bookmarks/bookmark_select) |
| 3852 | `EEID_BOOKMARK_CUT` | [\[この文書のブックマークされた行を切り取り\] コマンド](../../cmd/bookmarks/bookmark_cut) |
| 3853 | `EEID_BOOKMARK_COPY` | [\[この文書のブックマークされた行をコピー\] コマンド](../../cmd/bookmarks/bookmark_copy) |
| 3999 | `EEID_BOOKMARK_NEXT_AROUND` | [\[この文書の次のブックマーク(一周)\] コマンド](../../cmd/bookmarks/bookmark_next_around) |
| 4000 | `EEID_BOOKMARK_PREV_AROUND` | [\[この文書の前のブックマーク(一周)\] コマンド](../../cmd/bookmarks/bookmark_prev_around) |
| 4320 | `EEID_BOOKMARK_TOGGLE` | [\[ブックマークを設定/解除\] コマンド](../../cmd/bookmarks/bookmark_toggle) |
| 4321 | `EEID_BOOKMARK_NEXT` | [\[このグループの次のブックマーク\] コマンド](../../cmd/bookmarks/bookmark_next) |
| 4322 | `EEID_BOOKMARK_PREV` | [\[このグループの前のブックマーク\] コマンド](../../cmd/bookmarks/bookmark_prev) |
| 4323 | `EEID_BOOKMARK_CLEAR` | [\[この文書のブックマークをクリア\] コマンド](../../cmd/bookmarks/bookmark_clear) |
| 4351 | `EEID_BOOKMARK_NEXT_WITHIN` | [\[この文書の次のブックマーク\] コマンド](../../cmd/bookmarks/bookmark_next_within) |
| 4352 | `EEID_BOOKMARK_PREV_WITHIN` | [\[この文書の前のブックマーク\] コマンド](../../cmd/bookmarks/bookmark_prev_within) |
| 4353 | `EEID_BOOKMARK_SET` | [\[ブックマークを設定\] コマンド](../../cmd/bookmarks/bookmark_set) |
| 4354 | `EEID_BOOKMARK_RESET` | [\[ブックマークを解除\] コマンド](../../cmd/bookmarks/bookmark_reset) |
| 4588 | `EEID_BOOKMARK_INVERT` | [\[この文書のブックマークを反転\] コマンド](../../cmd/bookmarks/bookmark_invert) |
| 4589 | `EEID_BOOKMARK_DELETE` | [\[この文書のブックマークされた行を削除\] コマンド](../../cmd/bookmarks/bookmark_delete) |
| 4590 | `EEID_BOOKMARK_EXTRACT` | [\[この文書のブックマークされた行を抽出して新規作成\] コマンド](../../cmd/bookmarks/bookmark_extract) |
| 4592 | `EEID_BOOKMARK_GROUP_EXTRACT` | [\[このグループのブックマークされた行を抽出して新規作成\] コマンド](../../cmd/bookmarks/bookmark_group_extract) |
| 4594 | `EEID_BOOKMARK_GROUP_CLEAR` | [\[このグループのブックマークをクリア\] コマンド](../../cmd/bookmarks/bookmark_group_clear) |
| 4595 | `EEID_BOOKMARK_GROUP_INVERT` | [\[このグループのブックマークを反転\] コマンド](../../cmd/bookmarks/bookmark_group_invert) |
| 4596 | `EEID_BOOKMARK_GROUP_DELETE` | [\[このグループのブックマークされた行を削除\] コマンド](../../cmd/bookmarks/bookmark_group_delete) |
| 23285 | `EEID_BOOKMARK_BAR` | [\[ブックマーク\] コマンド](../../cmd/bookmarks/bookmark_bar) |

## \[検索\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3904 | `EEID_FILTERBAR_BROWSE_EXP_F` | [\[フィルター用の表現の参照 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_browse_exp_f) |
| 3905 | `EEID_FILTERBAR_REFRESH` | [\[最新の情報に更新 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_refresh) |
| 3906 | `EEID_FILTERBAR_INCREMENTAL` | [\[インクリメンタル サーチ (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_incremental) |
| 3907 | `EEID_FILTERBAR_CASE` | [\[大文字と小文字を区別する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_case) |
| 3908 | `EEID_FILTERBAR_REG_EXP` | [\[正規表現を使用する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_reg_exp) |
| 3909 | `EEID_FILTERBAR_ESCAPE` | [\[エスケープ シーケンスを使用する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_escape) |
| 3910 | `EEID_FILTERBAR_ONLY_WORD` | [\[単語のみ検索する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_only_word) |
| 3912 | `EEID_FOCUS_FILTER_BAR` | [\[フィルター ツール バーにフォーカスを設定する\] コマンド](../../cmd/search/focus_filter_bar) |
| 3913 | `EEID_CLOSE_FILTER_BAR` | [\[フィルター ツール バーを閉じる\] コマンド](../../cmd/search/close_filter_bar) |
| 3914 | `EEID_FILTERBAR_ABORT` | [\[中止 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_abort) |
| 3915 | `EEID_FILTERBAR_LIMIT` | [\[複数行の変更をブロック (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_limit) |
| 3916 | `EEID_FILTERBAR_NEGATIVE` | [\[否定 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_negative) |
| 3919 | `EEID_FILTERBAR_ADVANCED` | [\[高度なフィルター (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_advanced) |
| 3923 | `EEID_FINDBAR_ADVANCED` | [\[高度 (検索ツール バー)\] コマンド](../../cmd/search/findbar_advanced) |
| 3927 | `EEID_FILTERBAR_BOOKMARK` | [\[すべてブックマーク (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_bookmark) |
| 3928 | `EEID_FILTERBAR_EXTRACT` | [\[すべて抽出 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_extract) |
| 3953 | `EEID_QL_SYMBOLS` | [\[シンボルを検索\] コマンド {{win}}](../../cmd/search/ql_symbols) |
| 4004 | `EEID_FILTERBAR_BOOKMARKED_ONLY` | [\[ブックマークが設定された行のみ (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_bookmarked_only) |
| 4005 | `EEID_FILTERBAR_UNBOOKMARKED_ONLY` | [\[ブックマークが設定されていない行のみ (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_unbookmarked_only) |
| 4006 | `EEID_FILTERBAR_MATCH_NL` | [\[改行コードが一致する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_match_nl) |
| 4007 | `EEID_FILTERBAR_CR_ONLY` | [\[CRのみ (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_cr_only) |
| 4008 | `EEID_FILTERBAR_LF_ONLY` | [\[LFのみ (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_lf_only) |
| 4009 | `EEID_FILTERBAR_CR_LF` | [\[CR+LF (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_cr_lf) |
| 4010 | `EEID_FILTERBAR_NL_OTHERS` | [\[その他 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_nl_others) |
| 4013 | `EEID_FILTERBAR_NUMBER_RANGE` | [\[数値範囲を使用する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_number_range) |
| 4014 | `EEID_FINDBAR_NUMBER_RANGE` | [\[数値範囲を使用する (検索ツール バー)\] コマンド](../../cmd/search/findbar_number_range) |
| 4032 | `EEID_FILTERBAR_WHOLE_STRING` | [\[文字列全体に一致する (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_whole_string) |
| 4041 | `EEID_EXTRACT_FREQUENT` | [\[頻出文字列を抽出\] コマンド](../../cmd/search/extract_frequent) |
| 4049 | `EEID_FIND_LONGEST` | [\[最長行/セルを検索\] コマンド](../../cmd/search/find_longest) |
| 4050 | `EEID_FIND_SHORTEST` | [\[空でない最短行/セルを検索\] コマンド](../../cmd/search/find_shortest) |
| 4064 | `EEID_FIND_EMPTY_OR_SHORTEST` | [\[最短行/セルを検索\] コマンド](../../cmd/search/find_empty_or_shortest) |
| 4070 | `EEID_FINDBAR_FIND_DLG` | [\[<< 検索 (検索ツール バー)\] コマンド](../../cmd/search/findbar_find_dlg) |
| 4084 | `EEID_FILTERBAR_EXTRACT_MATCHES` | [\[一致した文字列を抽出 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_extract_matches) |
| 4086 | `EEID_FILTERBAR_EXTRACT_OPTIONS` | [\[抽出オプション (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_extract_options) |
| 4200 | `EEID_EDIT_FIND` | [\[検索\] コマンド](../../cmd/search/edit_find) |
| 4201 | `EEID_EDIT_REPLACE` | [\[置換\] コマンド](../../cmd/search/edit_replace) |
| 4202 | `EEID_EDIT_REPEAT` | [\[次を検索\] コマンド](../../cmd/search/edit_repeat) |
| 4203 | `EEID_EDIT_REPEAT_BACK` | [\[前を検索\] コマンド](../../cmd/search/edit_repeat_back) |
| 4204 | `EEID_FIND_NEXT_WORD` | [\[次の文字列を検索\] コマンド](../../cmd/search/find_next_word) |
| 4205 | `EEID_FIND_PREV_WORD` | [\[前の文字列を検索\] コマンド](../../cmd/search/find_prev_word) |
| 4206 | `EEID_ERASE_FIND_HILITE` | [\[検索文字列の強調を解除\] コマンド](../../cmd/search/erase_find_hilite) |
| 4207 | `EEID_GREP` | [\[ファイルから検索\] コマンド](../../cmd/search/grep) |
| 4325 | `EEID_RETRIEVE_FIND_TEXT` | [\[検索文字列を設定\] コマンド](../../cmd/search/retrieve_find_text) |
| 4362 | `EEID_REPLACE_IN_FILES` | [\[ファイルから置換\] コマンド](../../cmd/search/replace_in_files) |
| 4375 | `EEID_FIND_NEXT_UNICODE` | [\[次の警告すべき/Unicode文字を検索\] コマンド](../../cmd/search/find_next_unicode) |
| 4376 | `EEID_FIND_PREV_UNICODE` | [\[前の警告すべき/Unicode文字を検索\] コマンド](../../cmd/search/find_prev_unicode) |
| 4377 | `EEID_ERASE_UNICODE_HILITE` | [\[Unicode文字の強調を解除\] コマンド](../../cmd/search/erase_unicode_hilite) |
| 4446 | `EEID_RETRIEVE_REPLACE_TEXT` | [\[置換文字列を設定\] コマンド](../../cmd/search/retrieve_replace_text) |
| 4447 | `EEID_REPLACE_NEXT` | [\[次を置換\] コマンド](../../cmd/search/replace_next) |
| 4565 | `EEID_FOCUS_FIND_BAR` | [\[検索ツール バーにフォーカスを設定する\] コマンド](../../cmd/search/focus_find_bar) |
| 4567 | `EEID_FINDBAR_BROWSE_EXP_F` | [\[検索用の表現の参照 (検索ツール バー)\] コマンド](../../cmd/search/findbar_browse_exp_f) |
| 4568 | `EEID_FINDBAR_BROWSE_EXP_R` | [\[置換用の表現の参照 (検索ツール バー)\] コマンド](../../cmd/search/findbar_browse_exp_r) |
| 4569 | `EEID_FINDBAR_FIND_PREV` | [\[前を検索 (検索ツール バー)\] コマンド](../../cmd/search/findbar_find_prev) |
| 4570 | `EEID_FINDBAR_FIND_NEXT` | [\[次を検索 (検索ツール バー)\] コマンド](../../cmd/search/findbar_find_next) |
| 4571 | `EEID_FINDBAR_INCREMENTAL` | [\[インクリメンタル サーチ (検索ツール バー)\] コマンド](../../cmd/search/findbar_incremental) |
| 4572 | `EEID_FINDBAR_OPEN_DOC` | [\[グループのすべての文書から検索 (検索ツール バー)\] コマンド](../../cmd/search/findbar_open_doc) |
| 4573 | `EEID_FINDBAR_CASE` | [\[大文字と小文字を区別する (検索ツール バー)\] コマンド](../../cmd/search/findbar_case) |
| 4574 | `EEID_FINDBAR_REG_EXP` | [\[正規表現を使用する (検索ツール バー)\] コマンド](../../cmd/search/findbar_reg_exp) |
| 4575 | `EEID_FINDBAR_ESCAPE` | [\[エスケープ シーケンスを使用する (検索ツール バー)\] コマンド](../../cmd/search/findbar_escape) |
| 4576 | `EEID_FINDBAR_ONLY_WORD` | [\[単語のみ検索する (検索ツール バー)\] コマンド](../../cmd/search/findbar_only_word) |
| 4577 | `EEID_FINDBAR_AROUND` | [\[折り返しあり (検索ツール バー)\] コマンド](../../cmd/search/findbar_around) |
| 4578 | `EEID_FINDBAR_COUNT` | [\[一致する文字列を数える (検索ツール バー)\] コマンド](../../cmd/search/findbar_count) |
| 4579 | `EEID_FINDBAR_REPLACE_DLG` | [\[置換 >\> (検索ツール バー)\] コマンド](../../cmd/search/findbar_replace_dlg) |
| 4580 | `EEID_FINDBAR_SEL_ONLY` | [\[選択した範囲のみ (検索ツール バー)\] コマンド](../../cmd/search/findbar_sel_only) |
| 4581 | `EEID_FINDBAR_REPLACE_NEXT` | [\[次を置換 (検索ツール バー)\] コマンド](../../cmd/search/findbar_replace_next) |
| 4582 | `EEID_FINDBAR_REPLACE_ALL` | [\[すべて置換 (検索ツール バー)\] コマンド](../../cmd/search/findbar_replace_all) |
| 4584 | `EEID_CLOSE_FIND_BAR` | [\[検索ツール バーを閉じる\] コマンド](../../cmd/search/close_find_bar) |
| 4603 | `EEID_SELECT_ALL_OCCURRENCES` | [\[すべての文字列を選択\] コマンド](../../cmd/search/select_all_occurrences) |
| 4604 | `EEID_ADD_NEXT_OCCURRENCE` | [\[次の文字列を選択に追加\] コマンド](../../cmd/search/add_next_occurrence) |
| 4605 | `EEID_ADD_NEXT2_OCCURRENCE` | [\[次の次の文字列を選択に追加\] コマンド](../../cmd/search/add_next2_occurrence) |
| 23235 | `EEID_FILTERBAR_FUZZY` | [\[あいまい一致 (フィルター ツール バー)\] コマンド](../../cmd/search/filterbar_fuzzy) |
| 23236 | `EEID_FINDBAR_FUZZY` | [\[あいまい一致 (検索ツール バー)\] コマンド](../../cmd/search/findbar_fuzzy) |
| 23242 | `EEID_GO_TO_DEFINITION` | [\[定義へ移動\] コマンド {{win}}](../../cmd/search/go_to_definition) |

## \[表示\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3862 | `EEID_ADD_REMOVE_GUIDE` | [\[ユーザー定義ガイドを追加/削除\] コマンド](../../cmd/view/add_remove_guide) |
| 3863 | `EEID_VIEW_USER_DEFINED_GUIDES` | [\[ユーザー定義ガイド\] コマンド](../../cmd/view/view_user_defined_guides) |
| 3872 | `EEID_OUTLINE_BAR` | [\[アウトライン バー\] コマンド](../../cmd/view/outline_bar) |
| 3873 | `EEID_OUTLINE_GUIDE` | [\[アウトライン ガイド\] コマンド](../../cmd/view/outline_guide) |
| 3874 | `EEID_OUTLINE_BAR_GUIDE` | [\[アウトライン バーとガイド\] コマンド](../../cmd/view/outline_bar_guide) |
| 3875 | `EEID_OUTLINE_POPUP` | [\[アウトライン (ポップアップ メニュー)\] コマンド](../../cmd/view/outline_popup) |
| 3876 | `EEID_RESET_FONT_SIZE` | [\[フォント サイズをリセット\] コマンド](../../cmd/view/reset_font_size) |
| 3877 | `EEID_SET_DEFAULT_FONT_SIZE` | [\[現在のフォント サイズを既定に設定\] コマンド](../../cmd/view/set_default_font_size) |
| 3890 | `EEID_SHOW_SV_BAR` | [\[CSVツール バー\] コマンド](../../cmd/view/show_sv_bar) |
| 3911 | `EEID_SHOW_FILTER_BAR` | [\[フィルター ツール バー\] コマンド](../../cmd/view/show_filter_bar) |
| 3949 | `EEID_TOGGLE_OUTPUT_WRAP` | [\[ウィンドウの右端で折り返し (アウトプット バー)\] コマンド](../../cmd/view/toggle_output_wrap) |
| 3967 | `EEID_SHOW_CELL_BAR` | [\[セル ツール バー\] コマンド](../../cmd/view/show_cell_bar) |
| 3968 | `EEID_CELL_BAR_OPTIONS` | [\[セル ツール バー オプション (ポップアップ)\] コマンド](../../cmd/view/cell_bar_options) |
| 3969 | `EEID_CELL_BAR_AUTO_SHOW` | [\[セル ツール バーの表示/非表示を自動的に切り替える\] コマンド](../../cmd/view/auto_show_hide_cell_bar) |
| 3970 | `EEID_CELL_BAR_AUTO_FOCUS` | [\[自動的にフォーカスを設定する (セル ツール バー)\] コマンド](../../cmd/view/auto_set_focus) |
| 3971 | `EEID_CELL_BAR_AUTO_HEIGHT` | [\[自動的に高さを調節する (セル ツール バー)\] コマンド](../../cmd/view/auto_adjust_height) |
| 3997 | `EEID_USE_DIRECT_WRITE` | [\[DirectWriteを使用\] コマンド {{win}}](../../cmd/view/use_directwrite) |
| 4011 | `EEID_CLEAR_SAVED_MARKERS` | [\[保存行のマーカーをクリア\] コマンド](../../cmd/view/clear_saved_markers) |
| 4038 | `EEID_TOGGLE_VALIDATION_BAR` | [\[構文チェッカー\] コマンド](../../cmd/view/toggle_validation_bar) |
| 4040 | `EEID_VIEW_ALL_MARKS` | [\[すべての記号\] コマンド](../../cmd/view/view_all_marks) |
| 4042 | `EEID_MARKER_COUNT_MATCHES` | [\[マーカーに一致する文字列を数える\] コマンド](../../cmd/view/marker_count_matches) |
| 4043 | `EEID_MARKER_CLEAR_COUNT` | [\[マーカーに一致する文字列の数をクリアする\] コマンド](../../cmd/view/marker_clear_count) |
| 4061 | `EEID_TOGGLE_NOTIFICATIONS` | [\[通知バー\] コマンド](../../cmd/view/toggle_notifications) |
| 4068 | `EEID_ALL_BASIC_TOOLBARS` | [\[すべての基本ツール バーの表示/非表示を切り替え\] コマンド](../../cmd/view/all_basic_toolbars) |
| 4069 | `EEID_ALL_SPECIAL_TOOLBARS` | [\[すべての特別ツール バーの表示/非表示を切り替え\] コマンド](../../cmd/view/all_special_toolbars) |
| 4072 | `EEID_MAIN_MENU` | [\[メイン メニュー\] コマンド {{win}}](../../cmd/view/main_menu) |
| 4208 | `EEID_WRAP_NONE` | [\[折り返さない\] コマンド](../../cmd/view/wrap_none) |
| 4209 | `EEID_WRAP_BY_CHAR` | [\[指定文字数で折り返し\] コマンド](../../cmd/view/wrap_by_char) |
| 4210 | `EEID_WRAP_BY_WINDOW` | [\[ウィンドウの右端で折り返し\] コマンド](../../cmd/view/wrap_by_window) |
| 4212 | `EEID_VIEW_STATUS_BAR` | [\[ステータス バー\] コマンド](../../cmd/view/view_status_bar) |
| 4213 | `EEID_WATCH_CHAR_CODE` | [\[文字コード値\] コマンド](../../cmd/view/watch_char_code) |
| 4218 | `EEID_FONT` | [\[フォントの設定\] コマンド](../../cmd/view/font) |
| 4282 | `EEID_FONT_POPUP` | [\[フォント (ポップアップ メニュー)\] コマンド](../../cmd/view/font_popup) |
| 4285 | `EEID_SHOW_PLUGINS_BAR` | [\[プラグイン ツール バー\] コマンド](../../cmd/view/show_plugins_bar) |
| 4318 | `EEID_WRAP_BY_PAPER` | [\[ページの右端で折り返し\] コマンド](../../cmd/view/wrap_by_paper) |
| 4319 | `EEID_SHOW_TOOLS_BAR` | [\[ツール ツール バー\] コマンド](../../cmd/view/show_tools_bar) |
| 4340 | `EEID_SHOW_BAR_TITLE` | [\[ツール バーのタイトル\] コマンド](../../cmd/view/show_bar_title) |
| 4341 | `EEID_LOCK_TOOLBARS` | [\[ツール バーを固定する\] コマンド](../../cmd/view/lock_toolbars) |
| 4370 | `EEID_VIEW_MARKS` | [\[記号\] コマンド](../../cmd/view/view_marks) |
| 4373 | `EEID_INCREASE_FONT_SIZE` | [\[大きいフォント サイズ\] コマンド](../../cmd/view/increase_font_size) |
| 4374 | `EEID_DECREASE_FONT_SIZE` | [\[小さいフォント サイズ\] コマンド](../../cmd/view/decrease_font_size) |
| 4398 | `EEID_SORT_FILE_NAME` | [\[名前で整列\] コマンド](../../cmd/view/sort_file_name) |
| 4399 | `EEID_SORT_TYPE` | [\[種類で整列\] コマンド](../../cmd/view/sort_type) |
| 4400 | `EEID_SORT_MODIFIED` | [\[更新日時で整列\] コマンド](../../cmd/view/sort_modified) |
| 4401 | `EEID_SORT_ZORDER` | [\[アクティブで整列\] コマンド](../../cmd/view/sort_zorder) |
| 4402 | `EEID_SORT_ASCENDING` | [\[昇順で整列\] コマンド](../../cmd/view/sort_ascending) |
| 4403 | `EEID_SORT_DESCENDING` | [\[降順で整列\] コマンド](../../cmd/view/sort_descending) |
| 4404 | `EEID_AUTO_SORT` | [\[タブの自動整列\] コマンド](../../cmd/view/auto_sort) |
| 4420 | `EEID_VIEW_OUTPUT` | [\[アウトプット バー\] コマンド](../../cmd/view/view_output) |
| 4421 | `EEID_SHOW_MACROS_BAR` | [\[マクロ ツール バー\] コマンド](../../cmd/view/show_macros_bar) |
| 4422 | `EEID_REFRESH_TOOLBARS` | [\[ツール バーを最新の情報に更新\] コマンド](../../cmd/view/refresh_toolbars) |
| 4448 | `EEID_VIEW_FUNCTION_BAR` | [\[ファンクション バー\] コマンド](../../cmd/view/view_function_bar) |
| 4449 | `EEID_LARGE_FILE_BAR` | [\[巨大ファイル コントローラー\] コマンド](../../cmd/view/large_file_bar) |
| 4452 | `EEID_OUTPUT_CLEAR` | [\[アウトプット バーのクリア\] コマンド](../../cmd/view/output_clear) |
| 4453 | `EEID_FULL_SCREEN` | [\[集中モード\] コマンド](../../cmd/view/full_screen) |
| 4530 | `EEID_VIEW_LINE_NUMBERS` | [\[行番号\] コマンド](../../cmd/view/view_line_numbers) |
| 4531 | `EEID_VIEW_RULER` | [\[ルーラー\] コマンド](../../cmd/view/view_ruler) |
| 4532 | `EEID_VIEW_RETURN` | [\[改行コード\] コマンド](../../cmd/view/view_return) |
| 4533 | `EEID_VIEW_EOF` | [\[EOF\] コマンド](../../cmd/view/view_eof) |
| 4534 | `EEID_VIEW_TAB` | [\[タブ\] コマンド](../../cmd/view/view_tab) |
| 4535 | `EEID_VIEW_SPACE` | [\[半角空白\] コマンド](../../cmd/view/view_space) |
| 4536 | `EEID_VIEW_WIDE_SPACE` | [\[全角空白\] コマンド](../../cmd/view/view_wide_space) |
| 4537 | `EEID_VIEW_CR_LF_SEPARATE` | [\[CRとLFを区別して表示\] コマンド](../../cmd/view/view_cr_lf_separate) |
| 4538 | `EEID_VIEW_CONTROL` | [\[制御文字\] コマンド](../../cmd/view/view_control) |
| 4539 | `EEID_VIEW_INDENT_GUIDES` | [\[インデント ガイド\] コマンド](../../cmd/view/view_indent_guides) |
| 4540 | `EEID_TOGGLE_AUTO_INDENT` | [\[自動インデント\] コマンド](../../cmd/view/toggle_auto_indent) |
| 4541 | `EEID_TOGGLE_SPACES_TAB` | [\[タブの代わりに空白を挿入\] コマンド](../../cmd/view/toggle_spaces_tab) |
| 4542 | `EEID_TOGGLE_WRAP_INDENT` | [\[折り返しインデント\] コマンド](../../cmd/view/toggle_wrap_indent) |
| 4549 | `EEID_TOGGLE_OUTPUT_SHORTCUTS` | [\[ショートカット キーを有効にする (アウトプット バー)\] コマンド](../../cmd/view/toggle_output_shortcuts) |
| 4550 | `EEID_TAB_COLUMN_POPUP` | [\[タブの桁数\] コマンド](../../cmd/view/tab_column_popup) |
| 4551 | `EEID_INDENT_COLUMN_POPUP` | [\[インデントの桁数\] コマンド](../../cmd/view/indent_column_popup) |
| 4559 | `EEID_SHOW_FIND_BAR` | [\[検索ツール バー\] コマンド](../../cmd/view/show_find_bar) |
| 4561 | `EEID_SHOW_MARKERS_BAR` | [\[マーカー ツール バー\] コマンド](../../cmd/view/show_markers_bar) |
| 4585 | `EEID_MARKER_ENABLE_ALL` | [\[すべてのマーカーを有効にする\] コマンド](../../cmd/view/marker_enable_all) |
| 4586 | `EEID_MARKER_DISABLE_ALL` | [\[すべてのマーカーを無効にする\] コマンド](../../cmd/view/marker_disable_all) |
| 4587 | `EEID_MARKER_DELETE_ALL` | [\[すべてのマーカーを削除する\] コマンド](../../cmd/view/marker_delete_all) |
| 4736–4799 | `EEID_MRU_FONT1 ... + 63` | [\[フォントの一覧\] コマンド](../../cmd/view/mru_font1) |
| 8704 | `EEID_CHARSET_DEFAULT` | [\[標準フォントで表示\] コマンド {{win}}](../../cmd/view/charset_default) |
| 8705 | `EEID_CHARSET_ARABIC` | [\[アラビア語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_arabic) |
| 8706 | `EEID_CHARSET_BALTIC` | [\[バルト言語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_baltic) |
| 8707 | `EEID_CHARSET_CENTRAL_EUROPE` | [\[中央ヨーロッパ言語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_central_europe) |
| 8708 | `EEID_CHARSET_CHINESE_SIMPLIFIED` | [\[簡体字中国語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_chinese_simplified) |
| 8709 | `EEID_CHARSET_CHINESE_TRADITIONAL` | [\[繁体字中国語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_chinese_traditional) |
| 8710 | `EEID_CHARSET_CYRILLIC` | [\[キリル言語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_cyrillic) |
| 8711 | `EEID_CHARSET_GREEK` | [\[ギリシャ語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_greek) |
| 8712 | `EEID_CHARSET_HEBREW` | [\[ヘブライ語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_hebrew) |
| 8713 | `EEID_CHARSET_JAPANESE` | [\[日本語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_japanese) |
| 8714 | `EEID_CHARSET_KOREAN` | [\[韓国語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_korean) |
| 8715 | `EEID_CHARSET_THAI` | [\[タイ語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_thai) |
| 8716 | `EEID_CHARSET_TURKISH` | [\[トルコ語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_turkish) |
| 8717 | `EEID_CHARSET_VIETNAMESE` | [\[ベトナム語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_vietnamese) |
| 8718 | `EEID_CHARSET_WESTERN_EUROPE` | [\[西ヨーロッパ言語フォントで表示\] コマンド {{win}}](../../cmd/view/charset_western_europe) |
| 8719 | `EEID_CHARSET_OEM` | [\[OEM/DOSフォントで表示\] コマンド {{win}}](../../cmd/view/charset_oem) |
| 22592–22607 | `EEID_LAYOUT1 ... + 15` | [\[レイアウト\] コマンド](../../cmd/view/layout1) |
| 22976–23231 | `EEID_TOOLBAR1 ... + 255` | [\[ツール バーの表示/非表示を切り替え\] コマンド](../../cmd/view/toolbar1) |
| 23241 | `EEID_TAG_LINKS` | [\[タグ リンク\] コマンド](../../cmd/view/tag_links) |
| 23243 | `EEID_VIEW_WEB` | [\[Webブラウザー\] コマンド](../../cmd/view/view_web) |
| 23251 | `EEID_SHOW_FAVORITES_BAR` | [\[お気に入りツール バー\] コマンド](../../cmd/view/show_favorites_bar) |
| 23274 | `EEID_SHOW_MARKDOWN_BAR` | [\[Markdown/HTML ツール バー\] コマンド](../../cmd/view/show_markdown_bar) |
| 23287 | `EEID_SHOW_SNIPPETS_BAR` | [\[スニペット ツール バー\] コマンド](../../cmd/view/show_snippets_bar) |

## \[CSV\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3880 | `EEID_HEADING_TOGGLE` | [\[ヘディングの設定/解除 (ウィンドウ枠の固定/解除)\] コマンド](../../cmd/csv/heading_toggle) |
| 3881 | `EEID_HEADING_SET` | [\[ヘディングの設定 (ウィンドウ枠の固定)\] コマンド](../../cmd/csv/heading_set) |
| 3882 | `EEID_HEADING_RESET` | [\[列ヘディング 0\] コマンド](../../cmd/csv/heading_reset) |
| 3883 | `EEID_CONVERT_TO_FIXED_WIDTH` | [\[固定幅列に変換\] コマンド](../../cmd/csv/convert_to_fixed_width) |
| 3884 | `EEID_ADD_REMOVE_SEPARATOR` | [\[セパレーターを追加/削除\] コマンド](../../cmd/csv/add_remove_separator) |
| 3885 | `EEID_AUTO_ADD_SEPARATORS` | [\[自動的にセパレーターを追加\] コマンド](../../cmd/csv/auto_add_separators) |
| 3886 | `EEID_REMOVE_ALL_SEPARATORS` | [\[すべてのセパレーターを削除\] コマンド](../../cmd/csv/remove_all_separators) |
| 3887 | `EEID_INSERT_COLUMN` | [\[左に列挿入\] コマンド](../../cmd/csv/insert_column) |
| 3888 | `EEID_ADD_COLUMN` | [\[列を追加\] コマンド](../../cmd/csv/add_column) |
| 3891 | `EEID_CSV_CONVERTER` | [\[CSVコンバーター\] コマンド](../../cmd/csv/csv_converter) |
| 3893 | `EEID_SV_SEP_POPUP` | [\[列/セパレーター (ポップアップ メニュー)\] コマンド](../../cmd/csv/sv_sep_popup) |
| 3894 | `EEID_HEADING_1` | [\[列ヘディング 1\] コマンド](../../cmd/csv/heading_1) |
| 3895 | `EEID_HEADING_2` | [\[列ヘディング 2\] コマンド](../../cmd/csv/heading_2) |
| 3896 | `EEID_HEADING_3` | [\[列ヘディング 3\] コマンド](../../cmd/csv/heading_3) |
| 3897 | `EEID_HEADING_4` | [\[列ヘディング 4\] コマンド](../../cmd/csv/heading_4) |
| 3898 | `EEID_HEADING_POPUP` | [\[ヘディング (ポップアップ メニュー)\] コマンド](../../cmd/csv/heading_popup) |
| 3899 | `EEID_SV_POPUP` | [\[CSVモード (ポップアップ メニュー)\] コマンド](../../cmd/csv/sv_popup) |
| 3900 | `EEID_READ_ONLY_HEADINGS` | [\[列ヘディングは書き換え禁止\] コマンド](../../cmd/csv/read_only_headings) |
| 3901 | `EEID_ADJUST_COLUMN_VISIBLE` | [\[セパレーター位置を調節 (表示されている行のみ)\] コマンド](../../cmd/csv/adjust_column_visible) |
| 3902 | `EEID_REMOVE_UNNECESSARY_QUOTES` | [\[不要な引用符を削除\] コマンド](../../cmd/csv/remove_unnecessary_quotes) |
| 3921 | `EEID_JOIN_CSV` | [\[CSVの結合\] コマンド](../../cmd/csv/join_csv) |
| 3922 | `EEID_REMOVE_EMBEDDED_NL` | [\[CSVの埋め込み改行コードを削除\] コマンド](../../cmd/csv/remove_embedded_nl) |
| 3930 | `EEID_EXTRACT_COLUMNS` | [\[列を抽出\] コマンド](../../cmd/csv/extract_columns) |
| 3931 | `EEID_SELECT_COLUMN_WITH_HEADINGS` | [\[CSV列を選択 (ヘディング付き)\] コマンド](../../cmd/csv/select_column_with_headings) |
| 3959 | `EEID_CSV_CELL_MODE` | [\[セル選択モード\] コマンド](../../cmd/csv/csv_cell_mode) |
| 3960 | `EEID_CSV_EDIT_CELL` | [\[セル編集 (セル選択モードのみ)\] コマンド](../../cmd/csv/csv_edit_cell) |
| 3965 | `EEID_INSERT_COLUMN_RIGHT` | [\[右に列挿入\] コマンド](../../cmd/csv/insert_column_right) |
| 3966 | `EEID_ADD_QUOTES` | [\[すべてのセルを引用符で囲む\] コマンド](../../cmd/csv/add_quotes) |
| 3985 | `EEID_HEADER_TOGGLE` | [\[列ヘッダー\] コマンド](../../cmd/csv/header_toggle) |
| 3986 | `EEID_HEADER_NUM` | [\[列ヘッダーに1から始まる数字を使用\] コマンド](../../cmd/csv/header_num) |
| 3987 | `EEID_HEADER_ALPHA` | [\[列ヘッダーにアルファベットを使用\] コマンド](../../cmd/csv/header_alpha) |
| 3988 | `EEID_HEADER_ZERO_BASE` | [\[列ヘッダーに0から始まる数字を使用\] コマンド](../../cmd/csv/header_zero_base) |
| 3991 | `EEID_FLASH_FILL` | [\[フラッシュ フィル (セル選択モードのみ)\] コマンド](../../cmd/csv/flash_fill) |
| 3993 | `EEID_MAKE_COLUMNS_SAME` | [\[列数をそろえる\] コマンド](../../cmd/csv/make_columns_same) |
| 3998 | `EEID_DUPLICATE_COLUMN` | [\[列の2重化\] コマンド](../../cmd/csv/duplicate_column) |
| 4017 | `EEID_RIGHT_EDGE` | [\[右端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/right_edge) |
| 4018 | `EEID_LEFT_EDGE` | [\[左端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/left_edge) |
| 4019 | `EEID_TOP_EDGE` | [\[上端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/top_edge) |
| 4020 | `EEID_BOTTOM_EDGE` | [\[下端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/bottom_edge) |
| 4021 | `EEID_SHIFT_RIGHT_EDGE` | [\[選択範囲を右端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/shift_right_edge) |
| 4022 | `EEID_SHIFT_LEFT_EDGE` | [\[選択範囲を左端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/shift_left_edge) |
| 4023 | `EEID_SHIFT_TOP_EDGE` | [\[選択範囲を上端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/shift_top_edge) |
| 4024 | `EEID_SHIFT_BOTTOM_EDGE` | [\[選択範囲を下端へ (セル選択モードのみ)\] コマンド](../../cmd/csv/shift_bottom_edge) |
| 4033 | `EEID_CLEAR_CONTENTS` | [\[値をクリア (セル選択モードのみ)\] コマンド](../../cmd/csv/clear_contents) |
| 4046 | `EEID_MOVE_COLUMN` | [\[列を移動/コピー\] コマンド](../../cmd/csv/move_column) |
| 4047 | `EEID_COMBINE_COLUMNS` | [\[列を結合\] コマンド](../../cmd/csv/combine_columns) |
| 4052 | `EEID_RESET_COLUMN_WIDTH` | [\[列幅をリセット\] コマンド](../../cmd/csv/reset_column_width) |
| 4057 | `EEID_SPLIT_COLUMN` | [\[列を分割\] コマンド](../../cmd/csv/split_column) |
| 4060 | `EEID_COMBINE_LINES` | [\[行を結合\] コマンド](../../cmd/csv/combine_lines) |
| 4067 | `EEID_CSV_HIDE_QUOTES` | [\[一時的に引用符を非表示\] コマンド](../../cmd/csv/csv_hide_quotes) |
| 4077 | `EEID_CSV_NEXT_CELL` | [\[次のセル (セル選択モードのみ)\] コマンド](../../cmd/csv/csv_next_cell) |
| 4078 | `EEID_CSV_PREV_CELL` | [\[前のセル (セル選択モードのみ)\] コマンド](../../cmd/csv/csv_prev_cell) |
| 4079 | `EEID_CSV_UP` | [\[上のセル (セル選択モードのみ)\] コマンド](../../cmd/csv/csv_up) |
| 4080 | `EEID_CSV_DOWN` | [\[下のセル (セル選択モードのみ)\] コマンド](../../cmd/csv/csv_down) |
| 4081 | `EEID_PIVOT_TABLE` | [\[ピボット テーブル\] コマンド](../../cmd/csv/pivot_table) |
| 4082 | `EEID_TRANSPOSE` | [\[行/列の入れ替え\] コマンド](../../cmd/csv/transpose) |
| 4083 | `EEID_UNPIVOT` | [\[ピボット解除\] コマンド](../../cmd/csv/unpivot) |
| 4087 | `EEID_HIDE_COLUMN` | [\[列の非表示\] コマンド](../../cmd/csv/hide_column) |
| 4088 | `EEID_UNHIDE_COLUMN` | [\[列の再表示\] コマンド](../../cmd/csv/unhide_column) |
| 4091 | `EEID_ROW_HEADING_RESET` | [\[行ヘディング 0\] コマンド](../../cmd/csv/row_heading_reset) |
| 4092 | `EEID_ROW_HEADING_1` | [\[行ヘディング 1\] コマンド](../../cmd/csv/row_heading_1) |
| 4093 | `EEID_ROW_HEADING_2` | [\[行ヘディング 2\] コマンド](../../cmd/csv/row_heading_2) |
| 4094 | `EEID_ROW_HEADING_3` | [\[行ヘディング 3\] コマンド](../../cmd/csv/row_heading_3) |
| 4095 | `EEID_ROW_HEADING_4` | [\[行ヘディング 4\] コマンド](../../cmd/csv/row_heading_4) |
| 4459 | `EEID_MODE_CSV` | [\[CSV(カンマ区切り)モード\] コマンド](../../cmd/csv/mode_csv) |
| 4460 | `EEID_ADJUST_COLUMN` | [\[セパレーター位置を調節 (文書全体)\] コマンド](../../cmd/csv/adjust_column) |
| 4461 | `EEID_SELECT_COLUMN` | [\[CSV列を選択 (ヘディングなし)\] コマンド](../../cmd/csv/select_column) |
| 4471 | `EEID_MODE_TSV` | [\[TSV(タブ区切り)モード\] コマンド](../../cmd/csv/mode_tsv) |
| 4472 | `EEID_MODE_NORMAL` | [\[通常モード\] コマンド](../../cmd/csv/mode_normal) |
| 4476 | `EEID_MODE_DSV` | [\[DSV(ユーザー定義区切り)モード\] コマンド](../../cmd/csv/mode_dsv) |
| 4489 | `EEID_SELECT_CELL` | [\[セルを選択\] コマンド](../../cmd/csv/select_cell) |
| 4490 | `EEID_NEXT_CELL` | [\[次のセル\] コマンド](../../cmd/csv/next_cell) |
| 4491 | `EEID_PREV_CELL` | [\[前のセル\] コマンド](../../cmd/csv/prev_cell) |
| 22528–22591 | `EEID_SV_MODE ... + 63` | [\[CSV (複数項目)\] コマンド](../../cmd/csv/sv_mode) |
| 22656–22719 | `EEID_CONVERT_TO_SV ... + 63` | [\[CSVに変換 (複数項目)\] コマンド](../../cmd/csv/convert_to_sv) |
| 23232 | `EEID_ALIGN_LEFT` | [\[左揃え\] コマンド](../../cmd/csv/align_left) |
| 23233 | `EEID_ALIGN_CENTER` | [\[中央揃え\] コマンド](../../cmd/csv/align_center) |
| 23234 | `EEID_ALIGN_RIGHT` | [\[右揃え\] コマンド](../../cmd/csv/align_right) |
| 23239 | `EEID_MANAGE_COLUMNS` | [\[列の管理\] コマンド](../../cmd/csv/manage_columns) |

## \[並べ替え\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3903 | `EEID_SORT_MULTI` | [\[高度な並べ替え\] コマンド](../../cmd/sort/sort_multi) |
| 3917 | `EEID_SORT_LENGTH_A` | [\[短い文字列から長い文字列へ並べ替え\] コマンド](../../cmd/sort/sort_length_a) |
| 3918 | `EEID_SORT_LENGTH_D` | [\[長い文字列から短い文字列へ並べ替え\] コマンド](../../cmd/sort/sort_length_d) |
| 3920 | `EEID_DELETE_DUPLICATE_ADVANCED` | [\[重複行の削除/ブックマーク(高度)\] コマンド](../../cmd/sort/delete_duplicate_advanced) |
| 3945 | `EEID_SORT_WORDS_A` | [\[単語が少ないから多いへ並べ替え\] コマンド](../../cmd/sort/sort_words_a) |
| 3946 | `EEID_SORT_WORDS_D` | [\[単語が多いから少ないへ並べ替え\] コマンド](../../cmd/sort/sort_words_d) |
| 3972 | `EEID_SORT_DATE_A` | [\[日時が古いから新しいへ並べ替え\] コマンド](../../cmd/sort/sort_date_a) |
| 3973 | `EEID_SORT_DATE_D` | [\[日時が新しいから古いへ並べ替え\] コマンド](../../cmd/sort/sort_date_d) |
| 4001 | `EEID_SORT_OCCURRENCE_A` | [\[出現頻度が少ないから多いへ並べ替え\] コマンド](../../cmd/sort/sort_occurrence_a) |
| 4002 | `EEID_SORT_OCCURRENCE_D` | [\[出現頻度が多いから少ないへ並べ替え\] コマンド](../../cmd/sort/sort_occurrence_d) |
| 4003 | `EEID_SORT_RANDOM` | [\[ランダムに並べ替え\] コマンド](../../cmd/sort/sort_random) |
| 4034 | `EEID_SORT_IPV4_A` | [\[IPv4 アドレス昇順に並べ替え\] コマンド](../../cmd/sort/sort_ipv4_a) |
| 4035 | `EEID_SORT_IPV4_D` | [\[IPv4 アドレス降順に並べ替え\] コマンド](../../cmd/sort/sort_ipv4_d) |
| 4036 | `EEID_SORT_IPV6_A` | [\[IPv6 アドレス昇順に並べ替え\] コマンド](../../cmd/sort/sort_ipv6_a) |
| 4037 | `EEID_SORT_IPV6_D` | [\[IPv6 アドレス降順に並べ替え\] コマンド](../../cmd/sort/sort_ipv6_d) |
| 4039 | `EEID_SORT_REVERSE` | [\[逆順に並べ替え\] コマンド](../../cmd/sort/sort_reverse) |
| 4477 | `EEID_SORT_TEXT_A` | [\[AからZへ並べ替え\] コマンド](../../cmd/sort/sort_text_a) |
| 4478 | `EEID_SORT_TEXT_D` | [\[ZからAへ並べ替え\] コマンド](../../cmd/sort/sort_text_d) |
| 4479 | `EEID_SORT_NUM_A` | [\[小さい値から大きい値へ並べ替え\] コマンド](../../cmd/sort/sort_num_a) |
| 4480 | `EEID_SORT_NUM_D` | [\[大きい値から小さい値へ並べ替え\] コマンド](../../cmd/sort/sort_num_d) |
| 4564 | `EEID_DELETE_DUPLICATE` | [\[重複行の削除\] コマンド](../../cmd/sort/delete_duplicate) |
| 23237 | `EEID_SORT_SEL` | [\[選択範囲の分割文字列の並べ替え/重複の削除\] コマンド](../../cmd/sort/sort_sel) |
| 23238 | `EEID_SORT_COLUMNS` | [\[列の並べ替え\] コマンド](../../cmd/sort/sort_columns) |
| 23286 | `EEID_SORT_SIMILARITY` | [\[類似度で並べ替え\] コマンド](../../cmd/sort/sort_similarity) |

## \[比較\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3996 | `EEID_COMPARE_GENERATE_REPORT` | [\[レポートを作成\] コマンド](../../cmd/diff/compare_generate_report) |
| 4048 | `EEID_COMPARE_JUMP_TO_OTHER` | [\[他方にジャンプ\] コマンド](../../cmd/diff/compare_jump_to_other) |
| 4085 | `EEID_SPLIT_VIEW_DIRECT` | [\[分割表示\] コマンド](../../cmd/diff/split_view_direct) |
| 4089 | `EEID_COMPARE_PREV_CHAR` | [\[前の変更文字\] コマンド](../../cmd/diff/compare_prev_char) |
| 4090 | `EEID_COMPARE_NEXT_CHAR` | [\[次の変更文字\] コマンド](../../cmd/diff/compare_next_char) |
| 4492 | `EEID_COMPARE_DIRECT` | [\[比較\] コマンド](../../cmd/diff/compare_direct) |
| 4493 | `EEID_COMPARE_OPTIONS` | [\[オプションを指定して比較\] コマンド](../../cmd/diff/compare_options) |
| 4494 | `EEID_COMPARE_RESCAN` | [\[再スキャン\] コマンド](../../cmd/diff/compare_rescan) |
| 4495 | `EEID_SYNC_SCROLL_DIRECT` | [\[同期スクロール\] コマンド](../../cmd/diff/sync_scroll_direct) |
| 4496 | `EEID_SYNC_SCROLL_OPTIONS` | [\[オプションを指定して同期スクロール\] コマンド](../../cmd/diff/sync_scroll_options) |
| 4497 | `EEID_COMPARE_RESET` | [\[リセット\] コマンド](../../cmd/diff/compare_reset) |
| 4498 | `EEID_IGNORE_LEAD_SPACE` | [\[行頭の空白を無視\] コマンド](../../cmd/diff/ignore_lead_space) |
| 4499 | `EEID_IGNORE_TRAIL_SPACE` | [\[行末の空白を無視\] コマンド](../../cmd/diff/ignore_trail_space) |
| 4500 | `EEID_IGNORE_EMBEDDED_SPACE` | [\[埋め込まれた空白を無視\] コマンド](../../cmd/diff/ignore_embedded_space) |
| 4501 | `EEID_IGNORE_CASES` | [\[大文字と小文字を区別しない\] コマンド](../../cmd/diff/ignore_cases) |
| 4502 | `EEID_IGNORE_RETURNS` | [\[改行コードを無視\] コマンド](../../cmd/diff/ignore_returns) |
| 4503 | `EEID_IGNORE_COMMENT` | [\[コメントを無視\] コマンド](../../cmd/diff/ignore_comment) |
| 4504 | `EEID_IGNORE_ENCODING` | [\[エンコードを無視\] コマンド](../../cmd/diff/ignore_encoding) |
| 4505 | `EEID_SYNC_VERT` | [\[垂直同期スクロール\] コマンド](../../cmd/diff/sync_vert) |
| 4506 | `EEID_SYNC_HORZ` | [\[水平同期スクロール\] コマンド](../../cmd/diff/sync_horz) |
| 4507 | `EEID_SYNC_CARET` | [\[カーソル位置の同期\] コマンド](../../cmd/diff/sync_caret) |
| 4508 | `EEID_COMPARE_SAVE_OPTIONS` | [\[オプションの保存\] コマンド](../../cmd/diff/compare_save_options) |
| 4509 | `EEID_COMPARE_PREV` | [\[前の変更\] コマンド](../../cmd/diff/compare_prev) |
| 4510 | `EEID_COMPARE_NEXT` | [\[次の変更\] コマンド](../../cmd/diff/compare_next) |
| 4546 | `EEID_SYNC_RESTORE_POS` | [\[終了時ウィンドウ位置を復元\] コマンド](../../cmd/diff/sync_restore_pos) |
| 4556 | `EEID_COMPARE_PREV_LINE` | [\[前の変更行\] コマンド](../../cmd/diff/compare_prev_line) |
| 4557 | `EEID_COMPARE_NEXT_LINE` | [\[次の変更行\] コマンド](../../cmd/diff/compare_next_line) |
| 4593 | `EEID_COMPARE_BOOKMARK` | [\[変更をブックマーク\] コマンド](../../cmd/diff/compare_bookmark) |
| 23247 | `EEID_COPY_TO_OTHER` | [\[他へコピー\] コマンド](../../cmd/diff/copy_to_other) |
| 23248 | `EEID_COPY_ALL_TO_OTHER` | [\[すべて他へコピー\] コマンド](../../cmd/diff/copy_all_to_other) |

## \[マクロ\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3954 | `EEID_CUSTOMIZE_MACRO_MY_MACROS` | [\[マクロのカスタマイズ \- マイ マクロ\] コマンド](../../cmd/macros/customize_macro_my_macros) |
| 3955 | `EEID_CUSTOMIZE_MACRO_OPTIONS` | [\[マクロのカスタマイズ \- オプション\] コマンド](../../cmd/macros/customize_macro_options) |
| 4066 | `EEID_MACRO_STOP` | [\[マクロの停止\] コマンド](../../cmd/macros/macro_stop) |
| 4074 | `EEID_MACRO_RUN_CLIPBOARD` | [\[クリップボードのマクロを実行\] コマンド](../../cmd/macros/macro_run_clipboard) |
| 4216 | `EEID_QUICK_MACRO_RECORD` | [\[マクロの記録/停止\] コマンド](../../cmd/macros/quick_macro_record) |
| 4217 | `EEID_QUICK_MACRO_RUN` | [\[マクロの実行\] コマンド](../../cmd/macros/quick_macro_run) |
| 4346 | `EEID_MACRO_SAVE` | [\[マクロを保存\] コマンド](../../cmd/macros/macro_save) |
| 4347 | `EEID_MACRO_SELECT` | [\[マクロを選択\] コマンド](../../cmd/macros/macro_select) |
| 4348 | `EEID_MACRO_EDIT` | [\[マクロを編集\] コマンド](../../cmd/macros/macro_edit) |
| 4349 | `EEID_MACRO_SELECT_THIS` | [\[このマクロを選択\] コマンド](../../cmd/macros/macro_select_this) |
| 4350 | `EEID_CUSTOMIZE_MACRO` | [\[マクロのカスタマイズ\] コマンド](../../cmd/macros/customize_macro) |
| 4360 | `EEID_MACRO_HELP` | [\[マクロ リファレンス\] コマンド](../../cmd/macros/macro_help) |
| 4361 | `EEID_MACRO_HELP_WORD` | [\[マクロ キーワードを検索\] コマンド](../../cmd/macros/macro_help_word) |
| 4364 | `EEID_MACRO_RUN_OPTIONS` | [\[一時オプションを設定してマクロを実行\] コマンド](../../cmd/macros/macro_run_options) |
| 9216–10239 | `EEID_MACRO1 ... + 1023` | [\[マイ マクロの一覧\] コマンド](../../cmd/macros/macro1) |

## \[ツール\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3847 | `EEID_CONFIG_ASSOCIATE` | [\[構成の関連付け\] コマンド](../../cmd/tools/configuration_associations) |
| 3860 | `EEID_RESET_ALL` | [\[すべての設定をリセット\] コマンド](../../cmd/tools/reset_all_settings) |
| 3948 | `EEID_START_WINDOW` | [\[スタート ウィンドウ\] コマンド](../../cmd/tools/start_window) |
| 3951 | `EEID_QL_COMMANDS` | [\[コマンドを検索\] コマンド](../../cmd/tools/ql_commands) |
| 3952 | `EEID_QL_OPTIONS` | [\[オプションを検索\] コマンド](../../cmd/tools/ql_options) |
| 4219 | `EEID_CUSTOMIZE` | [\[現在の構成のプロパティ\] コマンド](../../cmd/tools/customize) |
| 4220 | `EEID_CONFIG_POPUP` | [\[構成の選択 (ポップアップ メニュー)\] コマンド](../../cmd/tools/config_popup) |
| 4221 | `EEID_CONFIG` | [\[構成の定義\] コマンド](../../cmd/tools/config) |
| 4222 | `EEID_COMMON_SETTINGS` | [\[カスタマイズ\] コマンド](../../cmd/tools/common_settings) |
| 4223 | `EEID_FILE_ASSOCIATE` | [\[関連付け\] コマンド {{win}}](../../cmd/tools/file_associate) |
| 4224 | `EEID_CUSTOMIZE_TOOLBAR` | [\[ツール バーのカスタマイズ\] コマンド](../../cmd/tools/customize_toolbar) |
| 4238 | `EEID_CUSTOMIZE_PLUG_INS` | [\[プラグインの設定\] コマンド](../../cmd/tools/customize_plug_ins) |
| 4267 | `EEID_ALL_COMMANDS` | [\[すべてのコマンド\] コマンド](../../cmd/tools/all_commands) |
| 4270 | `EEID_ALL_PROP` | [\[すべての構成のプロパティ\] コマンド](../../cmd/tools/all_prop) |
| 4273 | `EEID_CUSTOMIZE_TRAY` | [\[トレイ アイコンのカスタマイズ\] コマンド {{win}}](../../cmd/tools/customize_tray) |
| 4301 | `EEID_CONTEXT_MENU` | [\[コンテキスト メニュー\] コマンド](../../cmd/tools/context_menu) |
| 4324 | `EEID_CUSTOMIZE_TOOLS` | [\[外部ツールの設定\] コマンド](../../cmd/tools/customize_tools) |
| 4380 | `EEID_IMPORT_EXPORT` | [\[インポートとエクスポート\] コマンド](../../cmd/tools/import_export) |
| 4429 | `EEID_USER_MENU1` | [\[ユーザー メニュー (1)\] コマンド](../../cmd/tools/user_menu1) |
| 4430 | `EEID_USER_MENU2` | [\[ユーザー メニュー (2)\] コマンド](../../cmd/tools/user_menu2) |
| 4431 | `EEID_USER_MENU3` | [\[ユーザー メニュー (3)\] コマンド](../../cmd/tools/user_menu3) |
| 4432 | `EEID_USER_MENU4` | [\[ユーザー メニュー (4)\] コマンド](../../cmd/tools/user_menu4) |
| 4433 | `EEID_USER_MENU5` | [\[ユーザー メニュー (5)\] コマンド](../../cmd/tools/user_menu5) |
| 4434 | `EEID_USER_MENU6` | [\[ユーザー メニュー (6)\] コマンド](../../cmd/tools/user_menu6) |
| 4435 | `EEID_USER_MENU7` | [\[ユーザー メニュー (7)\] コマンド](../../cmd/tools/user_menu7) |
| 4436 | `EEID_USER_MENU8` | [\[ユーザー メニュー (8)\] コマンド](../../cmd/tools/user_menu8) |
| 4451 | `EEID_TERMINATE_TOOL` | [\[ツール ジョブの中止\] コマンド](../../cmd/tools/terminate_tool) |
| 4455 | `EEID_CUSTOMIZE_JUMP_LIST` | [\[ジャンプ リストのカスタマイズ\] コマンド {{win}}](../../cmd/tools/customize_jump_list) |
| 4562 | `EEID_CUSTOMIZE_MARKERS` | [\[マーカーのカスタマイズ\] コマンド](../../cmd/tools/customize_markers) |
| 4606 | `EEID_SPLIT_TO_FILES` | [\[ファイルを分割\] コマンド](../../cmd/tools/split_to_files) |
| 4607 | `EEID_COMBINE_FILES` | [\[ファイルを結合\] コマンド](../../cmd/tools/combine_files) |
| 4608 | `EEID_SEARCH_ALL_COMMANDS` | [\[クイック起動\] コマンド](../../cmd/tools/search_all_commands) |
| 5120–5375 | `EEID_SELECT_CONFIG ... + 255` | [\[構成の一覧\] コマンド](../../cmd/tools/select_config) |
| 5632–5887 | `EEID_PLUG_IN1 ... + 255` | [\[プラグインの一覧\] コマンド](../../cmd/tools/plug_in1) |
| 8192–8447 | `EEID_TOOL1 ... + 255` | [\[ツールの一覧\] コマンド](../../cmd/tools/tool1) |
| 8960 | `EEID_PROPERTY_MARGIN` | [\[基本のプロパティ\] コマンド](../../cmd/tools/property_margin) |
| 8961 | `EEID_PROPERTY_SCROLL` | [\[スクロールのプロパティ\] コマンド](../../cmd/tools/property_scroll) |
| 8962 | `EEID_PROPERTY_FILE` | [\[ファイルのプロパティ\] コマンド](../../cmd/tools/property_file) |
| 8963 | `EEID_PROPERTY_BACKUP` | [\[バックアップのプロパティ\] コマンド](../../cmd/tools/property_backup) |
| 8964 | `EEID_PROPERTY_AUTO_SAVE` | [\[自動保存のプロパティ\] コマンド](../../cmd/tools/property_auto_save) |
| 8966 | `EEID_PROPERTY_KINSOKU` | [\[禁則文字のプロパティ\] コマンド](../../cmd/tools/property_kinsoku) |
| 8967 | `EEID_PROPERTY_FACE` | [\[分割禁止単語のプロパティ\] コマンド](../../cmd/tools/property_face) |
| 8968 | `EEID_PROPERTY_HILITE` | [\[強調(1)のプロパティ\] コマンド](../../cmd/tools/property_hilite) |
| 8969 | `EEID_PROPERTY_COMMENT` | [\[強調(2)のプロパティ\] コマンド](../../cmd/tools/property_comment) |
| 8970 | `EEID_PROPERTY_SHOW` | [\[表示のプロパティ\] コマンド](../../cmd/tools/property_show) |
| 8971 | `EEID_PROPERTY_MARK` | [\[記号のプロパティ\] コマンド](../../cmd/tools/property_mark) |
| 8972 | `EEID_PROPERTY_PRINT` | [\[印刷のプロパティ\] コマンド](../../cmd/tools/property_print) |
| 8973 | `EEID_PROPERTY_LINK` | [\[リンクのプロパティ\] コマンド](../../cmd/tools/property_link) |
| 8974 | `EEID_PROPERTY_KEYBOARD` | [\[キーボードのプロパティ\] コマンド](../../cmd/tools/property_keyboard) |
| 8975 | `EEID_PROPERTY_SPELL` | [\[スペル チェックのプロパティ\] コマンド](../../cmd/tools/property_spell) |
| 8976 | `EEID_PROPERTY_OUTLINE` | [\[アウトラインのプロパティ\] コマンド](../../cmd/tools/property_outline) |
| 8977 | `EEID_PROPERTY_INDENT` | [\[タブ/インデントのプロパティ\] コマンド](../../cmd/tools/property_indent) |
| 8978 | `EEID_PROPERTY_FILE_NEW` | [\[ファイル新規作成時の詳細のプロパティ\] コマンド](../../cmd/tools/property_file_new) |
| 8979 | `EEID_PROPERTY_FILE_SAVE` | [\[ファイル保存時の詳細のプロパティ\] コマンド](../../cmd/tools/property_file_save) |
| 8980 | `EEID_PROPERTY_VALIDATION` | [\[構文チェックのプロパティ\] コマンド](../../cmd/tools/property_validation) |
| 8981 | `EEID_PROPERTY_CHAR_CHECK` | [\[文字チェックのプロパティ\] コマンド](../../cmd/tools/property_char_check) |
| 8982 | `EEID_PROPERTY_LANGUAGE_SERVER` | [\[言語サーバーのプロパティ\] コマンド](../../cmd/tools/property_language_server) |
| 9040 | `EEID_CUSTOMIZE_FILE` | [\[ファイルのカスタマイズ\] コマンド](../../cmd/tools/customize_file) |
| 9041 | `EEID_CUSTOMIZE_SEARCH` | [\[検索のカスタマイズ\] コマンド](../../cmd/tools/customize_search) |
| 9042 | `EEID_CUSTOMIZE_HISTORY` | [\[履歴のカスタマイズ\] コマンド](../../cmd/tools/customize_history) |
| 9043 | `EEID_CUSTOMIZE_WINDOW` | [\[ウィンドウのカスタマイズ\] コマンド](../../cmd/tools/customize_window) |
| 9044 | `EEID_CUSTOMIZE_TAB` | [\[タブのカスタマイズ\] コマンド](../../cmd/tools/customize_tab) |
| 9045 | `EEID_CUSTOMIZE_STATUS` | [\[ステータスのカスタマイズ\] コマンド](../../cmd/tools/customize_status) |
| 9046 | `EEID_CUSTOMIZE_ADVANCED` | [\[高度のカスタマイズ\] コマンド](../../cmd/tools/customize_advanced) |
| 9047 | `EEID_CUSTOMIZE_LANG` | [\[言語のカスタマイズ\] コマンド](../../cmd/tools/customize_lang) |
| 9048 | `EEID_CUSTOMIZE_SHORTCUT` | [\[ショートカットのカスタマイズ\] コマンド {{win}}](../../cmd/tools/customize_shortcut) |
| 9049 | `EEID_CUSTOMIZE_EDIT` | [\[編集のカスタマイズ\] コマンド](../../cmd/tools/customize_edit) |
| 9050 | `EEID_CUSTOMIZE_MARKS` | [\[記号のカスタマイズ\] コマンド](../../cmd/tools/customize_marks) |
| 9051 | `EEID_CUSTOMIZE_VIEW` | [\[表示のカスタマイズ\] コマンド](../../cmd/tools/customize_view) |
| 9052 | `EEID_CUSTOMIZE_MOUSE` | [\[マウスのカスタマイズ\] コマンド](../../cmd/tools/customize_mouse) |
| 9053 | `EEID_CUSTOMIZE_SORT` | [\[並べ替えのカスタマイズ\] コマンド](../../cmd/tools/customize_sort) |
| 9054 | `EEID_CUSTOMIZE_OUTLINE` | [\[アウトラインのカスタマイズ\] コマンド](../../cmd/tools/customize_outline) |
| 9055 | `EEID_CUSTOMIZE_SV` | [\[CSVフォーマットのカスタマイズ\] コマンド](../../cmd/tools/customize_sv) |
| 9056 | `EEID_CUSTOMIZE_FORMAT` | [\[形式のカスタマイズ\] コマンド](../../cmd/tools/customize_format) |
| 9057 | `EEID_CUSTOMIZE_ACTIVE_STRING` | [\[アクティブな文字列のカスタマイズ\] コマンド](../../cmd/tools/customize_active_string) |
| 9058 | `EEID_CUSTOMIZE_RENDERING` | [\[テキスト レンダリングのカスタマイズ\] コマンド {{win}}](../../cmd/tools/customize_rendering) |
| 9059 | `EEID_CUSTOMIZE_WORKSPACE` | [\[ワークスペースのカスタマイズ\] コマンド](../../cmd/tools/customize_workspace) |
| 9060 | `EEID_CUSTOMIZE_SYNC` | [\[同期のカスタマイズ\] コマンド](../../cmd/tools/customize_sync) |
| 9061 | `EEID_CUSTOMIZE_OPTIMIZATION` | [\[最適化のカスタマイズ\] コマンド](../../cmd/tools/customize_optimization) |
| 9062 | `EEID_CUSTOMIZE_VALIDATION` | [\[構文チェックのカスタマイズ\] コマンド](../../cmd/tools/customize_validation) |
| 9063 | `EEID_CUSTOMIZE_NOTIFICATIONS` | [\[通知のカスタマイズ\] コマンド](../../cmd/tools/customize_notifications) |
| 9064 | `EEID_CUSTOMIZE_UPDATE` | [\[更新のカスタマイズ\] コマンド](../../cmd/tools/customize_update) |
| 9065 | `EEID_CUSTOMIZE_URI_SCHEMES` | [\[URIスキームのカスタマイズ\] コマンド](../../cmd/tools/customize_uri_schemes) |
| 9066 | `EEID_CUSTOMIZE_CLIPBOARD` | [\[クリップボードのカスタマイズ\] コマンド](../../cmd/tools/customize_clipboard) |
| 9067 | `EEID_CUSTOMIZE_LAYOUTS` | [\[レイアウトのカスタマイズ\] コマンド](../../cmd/tools/customize_layouts) |
| 9068 | `EEID_CUSTOMIZE_CSV_OPTIONS` | [\[CSVオプションのカスタマイズ\] コマンド](../../cmd/tools/customize_csv_options) |
| 9069 | `EEID_CUSTOMIZE_WEB` | [\[Webブラウザーのカスタマイズ\] コマンド](../../cmd/tools/customize_web) |
| 9070 | `EEID_CUSTOMIZE_HELP` | [\[ヘルプのカスタマイズ\] コマンド](../../cmd/tools/customize_help) |
| 9072 | `EEID_CUSTOMIZE_FAVORITES` | [\[お気に入りのカスタマイズ\] コマンド](../../cmd/tools/customize_favorites) |
| 9075 | `EEID_CUSTOMIZE_MARKDOWN` | [\[Markdownのカスタマイズ\] コマンド](../../cmd/tools/customize_markdown) |
| 9076 | `EEID_CUSTOMIZE_PROXY` | [\[プロキシのカスタマイズ\] コマンド {{win}}](../../cmd/tools/customize_proxy) |
| 9077 | `EEID_CUSTOMIZE_TOOLBAR_OPTIONS` | [\[ツール バー オプションのカスタマイズ\] コマンド](../../cmd/tools/customize_toolbar_options) |
| 9078 | `EEID_CUSTOMIZE_TOOLBAR_BUTTONS` | [\[ツール バー ボタンのカスタマイズ\] コマンド](../../cmd/tools/customize_toolbar_buttons) |
| 9079 | `EEID_CUSTOMIZE_MENUS` | [\[メニューのカスタマイズ\] コマンド](../../cmd/tools/customize_menus) |
| 9080 | `EEID_CUSTOMIZE_ENCODINGS` | [\[ファイル エンコードのカスタマイズ\] コマンド](../../cmd/tools/customize_encodings) |
| 9081 | `EEID_CUSTOMIZE_SNIPPETS` | [\[スニペットのカスタマイズ\] コマンド](../../cmd/tools/customize_snippets) |
| 9082 | `EEID_CUSTOMIZE_FAST_VIEW` | [\[高速ビューのカスタマイズ\] コマンド](../../cmd/tools/customize_fast_view) |

## \[ウィンドウ\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3864 | `EEID_SCROLL_TOP` | [\[最上部にスクロール\] コマンド](../../cmd/window/scroll_top) |
| 3865 | `EEID_SCROLL_BOTTOM` | [\[最下部にスクロール\] コマンド](../../cmd/window/scroll_bottom) |
| 3866 | `EEID_SCROLL_PAGE_UP` | [\[前のページにスクロール\] コマンド](../../cmd/window/scroll_page_up) |
| 3867 | `EEID_SCROLL_PAGE_DOWN` | [\[次のページにスクロール\] コマンド](../../cmd/window/scroll_page_down) |
| 3868 | `EEID_SCROLL_PAGE_LEFT` | [\[左のページにスクロール\] コマンド](../../cmd/window/scroll_page_left) |
| 3869 | `EEID_SCROLL_PAGE_RIGHT` | [\[右のページにスクロール\] コマンド](../../cmd/window/scroll_page_right) |
| 3870 | `EEID_SCROLL_LEFT_EDGE` | [\[左の端にスクロール\] コマンド](../../cmd/window/scroll_left_edge) |
| 3871 | `EEID_SCROLL_RIGHT_EDGE` | [\[右の端にスクロール\] コマンド](../../cmd/window/scroll_right_edge) |
| 3975 | `EEID_MINIMAP_TOGGLE` | [\[ミニマップ\] コマンド](../../cmd/window/minimap_toggle) |
| 3976 | `EEID_MINIMAP_ZOOM_IN` | [\[ミニマップを拡大\] コマンド](../../cmd/window/minimap_zoom_in) |
| 3977 | `EEID_MINIMAP_ZOOM_OUT` | [\[ミニマップを縮小\] コマンド](../../cmd/window/minimap_zoom_out) |
| 3978 | `EEID_MINIMAP_ENTIRE_MAP` | [\[ミニマップ全体を表示\] コマンド](../../cmd/window/minimap_entire_map) |
| 3989 | `EEID_SCROLL_MARKS_TOGGLE` | [\[垂直スクロール バー上のマーカーの表示/非表示を切り替え\] コマンド](../../cmd/window/scroll_marks_toggle) |
| 4044 | `EEID_MINIMAP_HOVER` | [\[ポイントした時ミニマップを表示\] コマンド](../../cmd/window/minimap_hover) |
| 4170 | `EEID_SCROLL_UP` | [\[1行上へスクロール\] コマンド](../../cmd/window/scroll_up) |
| 4171 | `EEID_SCROLL_DOWN` | [\[1行下へスクロール\] コマンド](../../cmd/window/scroll_down) |
| 4214 | `EEID_NEXT_PANE` | [\[次のペイン\] コマンド](../../cmd/window/next_pane) |
| 4215 | `EEID_PREV_PANE` | [\[前のペイン\] コマンド](../../cmd/window/prev_pane) |
| 4239 | `EEID_WINDOW_ALWAYS_TOP` | [\[常に手前に表示\] コマンド](../../cmd/window/window_always_top) |
| 4240 | `EEID_WINDOW_SPLIT` | [\[分割\] コマンド](../../cmd/window/window_split) |
| 4241 | `EEID_WINDOW_CASCADE` | [\[重ねて表示\] コマンド](../../cmd/window/window_cascade) |
| 4242 | `EEID_WINDOW_TILE_HORZ` | [\[上下に並べて表示\] コマンド](../../cmd/window/window_tile_horz) |
| 4243 | `EEID_WINDOW_TILE_VERT` | [\[左右に並べて表示\] コマンド](../../cmd/window/window_tile_vert) |
| 4244 | `EEID_WINDOW_MINIMIZE_ALL` | [\[すべて最小化\] コマンド](../../cmd/window/window_minimize_all) |
| 4245 | `EEID_NEXT_WINDOW` | [\[次の文書\] コマンド](../../cmd/window/next_window) |
| 4246 | `EEID_PREV_WINDOW` | [\[前の文書\] コマンド](../../cmd/window/prev_window) |
| 4284 | `EEID_DELETE_PANES` | [\[分割の解除\] コマンド](../../cmd/window/window_delete_panes) |
| 4299 | `EEID_WINDOW_SPLIT_HORZ` | [\[上下に分割\] コマンド](../../cmd/window/window_split_horz) |
| 4300 | `EEID_WINDOW_SPLIT_VERT` | [\[左右に分割\] コマンド](../../cmd/window/window_split_vert) |
| 4335 | `EEID_WINDOW_SPLIT_HORZ_FIX` | [\[上下に分割して位置を固定\] コマンド](../../cmd/window/window_split_horz_fix) |
| 4336 | `EEID_WINDOW_SPLIT_VERT_FIX` | [\[左右に分割して位置を固定\] コマンド](../../cmd/window/window_split_vert_fix) |
| 4342 | `EEID_WINDOW_COMBINE` | [\[タブを有効にする\] コマンド](../../cmd/window/window_combine) |
| 4343 | `EEID_WINDOW_ALWAYS_TOP_ON` | [\[常に手前に表示 \- オン\] コマンド](../../cmd/window/window_always_top_on) |
| 4344 | `EEID_WINDOW_ALWAYS_TOP_OFF` | [\[常に手前に表示 \- オフ\] コマンド](../../cmd/window/window_always_top_off) |
| 4382 | `EEID_WINDOW_MOVE_NEXT` | [\[次へ移動\] コマンド](../../cmd/window/window_move_next) |
| 4383 | `EEID_WINDOW_MOVE_PREV` | [\[前へ移動\] コマンド](../../cmd/window/window_move_prev) |
| 4385 | `EEID_WINDOW_SPLIT_HORZ_TOGGLE` | [\[上下分割の切り替え\] コマンド](../../cmd/window/window_split_horz_toggle) |
| 4386 | `EEID_WINDOW_SPLIT_VERT_TOGGLE` | [\[左右分割の切り替え\] コマンド](../../cmd/window/window_split_vert_toggle) |
| 4387 | `EEID_GROUP_CLOSE_ALL` | [\[グループを閉じる\] コマンド](../../cmd/window/group_close_all) |
| 4388 | `EEID_GROUP_CLOSE_OTHERS` | [\[グループの他をすべて閉じる\] コマンド](../../cmd/window/group_close_others) |
| 4389 | `EEID_GROUP_CLOSE_LEFT` | [\[グループの左側をすべて閉じる\] コマンド](../../cmd/window/group_close_left) |
| 4390 | `EEID_GROUP_CLOSE_RIGHT` | [\[グループの右側をすべて閉じる\] コマンド](../../cmd/window/group_close_right) |
| 4391 | `EEID_NEW_GROUP` | [\[新しいグループ\] コマンド](../../cmd/window/new_group) |
| 4392 | `EEID_NEW_GROUP_MINIMIZE` | [\[新しい最小化グループ\] コマンド](../../cmd/window/new_group_minimize) |
| 4393 | `EEID_NEW_GROUP_CASCADE` | [\[新しい重ねたグループ\] コマンド](../../cmd/window/new_group_cascade) |
| 4394 | `EEID_NEW_GROUP_HORZ` | [\[新しい上下グループ\] コマンド](../../cmd/window/new_group_horz) |
| 4395 | `EEID_NEW_GROUP_VERT` | [\[新しい左右グループ\] コマンド](../../cmd/window/new_group_vert) |
| 4396 | `EEID_MOVE_PREV_GROUP` | [\[前のグループに移動\] コマンド](../../cmd/window/move_prev_group) |
| 4397 | `EEID_MOVE_NEXT_GROUP` | [\[次のグループに移動\] コマンド](../../cmd/window/move_next_group) |
| 4406 | `EEID_RESTORE_POS` | [\[ウィンドウを元の位置に戻す\] コマンド](../../cmd/window/restore_pos) |
| 4407 | `EEID_WINDOW_COMBINE_ON` | [\[タブを有効にする \- オン\] コマンド](../../cmd/window/window_combine_on) |
| 4408 | `EEID_WINDOW_COMBINE_OFF` | [\[タブを有効にする \- オフ\] コマンド](../../cmd/window/window_combine_off) |
| 4409 | `EEID_ACTIVE_PANE` | [\[アクティブなペイン\] コマンド](../../cmd/window/active_pane) |
| 4425 | `EEID_FOCUS_LEFT_BAR` | [\[左カスタム バー\] コマンド](../../cmd/window/left_custom_bar) |
| 4426 | `EEID_FOCUS_TOP_BAR` | [\[上カスタム バー\] コマンド](../../cmd/window/top_custom_bar) |
| 4427 | `EEID_FOCUS_RIGHT_BAR` | [\[右カスタム バー\] コマンド](../../cmd/window/right_custom_bar) |
| 4428 | `EEID_FOCUS_BOTTOM_BAR` | [\[下カスタム バー\] コマンド](../../cmd/window/bottom_custom_bar) |
| 4474 | `EEID_WINDOW_SCROLL_LEFT` | [\[左にスクロール\] コマンド](../../cmd/window/scroll_left) |
| 4475 | `EEID_WINDOW_SCROLL_RIGHT` | [\[右にスクロール\] コマンド](../../cmd/window/scroll_right) |
| 4523 | `EEID_SYNC_HORZ_SCROLL_SPLIT` | [\[分割ウィンドウの水平同期スクロール\] コマンド](../../cmd/window/sync_horz_scroll_split) |
| 4524 | `EEID_SYNC_VERT_SCROLL_SPLIT` | [\[分割ウィンドウの垂直同期スクロール\] コマンド](../../cmd/window/sync_vert_scroll_split) |
| 4543 | `EEID_RESTORE_COMBINED_POS` | [\[タブ ウィンドウを元の位置に戻す\] コマンド](../../cmd/window/restore_combined_pos) |
| 4544 | `EEID_NEXT_ZORDER_DOC` | [\[最後にアクセスした文書\] コマンド](../../cmd/window/next_zorder_doc) |
| 4545 | `EEID_PREV_ZORDER_DOC` | [\[最もアクセスしていない文書\] コマンド](../../cmd/window/prev_zorder_doc) |
| 4547 | `EEID_RIGHT_DOC` | [\[右の文書\] コマンド](../../cmd/window/right_doc) |
| 4548 | `EEID_LEFT_DOC` | [\[左の文書\] コマンド](../../cmd/window/left_doc) |
| 4552 | `EEID_NEXT_PANE_OR_BAR` | [\[次のペインまたはカスタム バー\] コマンド](../../cmd/window/next_pane_or_bar) |
| 4553 | `EEID_PREV_PANE_OR_BAR` | [\[前のペインまたはカスタム バー\] コマンド](../../cmd/window/prev_pane_or_bar) |
| 5376–5631 | `EEID_WINDOW_MENU ... + 255` | [\[文書の一覧\] コマンド](../../cmd/window/window_menu) |
| 23284 | `EEID_PANE_MENU` | [\[カスタム バー オプション\] コマンド](../../cmd/window/pane_menu) |

## \[AI\] カテゴリ (ChatAI プラグイン)

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 8983 | `EEID_PROPERTY_AI_ASSIST` | [\[AI支援のプロパティ\] コマンド](../../cmd/ai/property_ai_assist) |
| 9071 | `EEID_CUSTOMIZE_AI` | [\[AIオプションのカスタマイズ\] コマンド](../../cmd/ai/customize_ai) |
| 9073 | `EEID_CUSTOMIZE_AI_LIST` | [\[AIプロンプトのカスタマイズ\] コマンド](../../cmd/ai/customize_ai_list) |
| 23252 | `EEID_NEW_PROMPT` | [\[プロンプトの新規作成\] コマンド](../../cmd/ai/new_prompt) |
| 23253 | `EEID_SHOW_AI_BAR` | [\[AI ツール バー\] コマンド](../../cmd/ai/show_ai_bar) |
| 23254 | `EEID_VIEW_CHAT_AI` | [\[AIとチャット\] コマンド](../../cmd/ai/view_chat_ai) |
| 23288 | `EEID_AI_ASSISTED_WRITING` | [\[AIによる執筆支援\] コマンド](../../cmd/ai/ai_assisted_writing) |
| 29184–30207 | `EEID_AI_ITEM1 ... + 1023` | [\[AIプロンプト\] コマンド](../../cmd/ai/ai_item1) |

## \[ヘルプ\] カテゴリ

| 番号 | 定数 | コマンド |
| ---: | --- | --- |
| 3844 | `EEID_HELP_DOWNGRADE` | [\[ダウングレード\] コマンド](../../cmd/help/downgrade) |
| 3845 | `EEID_HELP_UPGRADE` | [\[アップグレード\] コマンド](../../cmd/help/upgrade) |
| 3932 | `EEID_HELP_INTERNET` | [\[オンライン ヘルプ\] コマンド {{win}}](../../cmd/help/help_internet) |
| 3933 | `EEID_HELP_LOCAL` | [\[ローカル ヘルプ\] コマンド {{win}}](../../cmd/help/help_local) |
| 4058 | `EEID_SEND_FEEDBACK` | [\[フィードバックを送信\] コマンド](../../cmd/help/send_feedback) |
| 4059 | `EEID_WRITE_REVIEW` | [\[レビューを書く\] コマンド](../../cmd/help/write_review) |
| 4247 | `EEID_HELP_FINDER` | [\[ヘルプ トピックの検索\] コマンド](../../cmd/help/help_finder) |
| 4248 | `EEID_HELP_REGIST` | [\[購入方法\] コマンド](../../cmd/help/help_regist) |
| 4249 | `EEID_WEB_HOME` | [\[EmEditorホームページを表示\] コマンド](../../cmd/help/web_home) |
| 4250 | `EEID_APP_ABOUT` | [\[バージョン情報\] コマンド](../../cmd/help/app_about) |
| 4298 | `EEID_KEYBOARD_MAP` | [\[キーボード マップ\] コマンド](../../cmd/help/keyboard_map) |
| 4481 | `EEID_CHECK_UPDATES` | [\[更新のチェック\] コマンド](../../cmd/help/check_updates) |
| 4482 | `EEID_CUSTOMIZE_UPDATE_CHECKER` | [\[更新チェッカーのカスタマイズ\] コマンド](../../cmd/help/customize_update_checker) |
| 23249 | `EEID_HELP_REGISTRATION_INFO` | [\[登録情報\] コマンド](../../cmd/help/registration_info) |
