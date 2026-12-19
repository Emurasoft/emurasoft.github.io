# EmEditor for Mac のショートカット キー

EmEditor for Mac には、既定のショートカット キーのセットが 2 つあります。

- \[Mac の既定\] は macOS の慣習に従います。Windows で Ctrl を使うショートカット キーは、通常、同じキーと ⌘ (Command) の組み合わせになります。macOS に独自のキーがあるコマンドでは、そのキーを使用します (\[やり直し\] は ⇧⌘Z、\[次を検索\] は ⌘G、\[置換\] は ⌥⌘F、\[ジャンプ\] は ⌘L)。カーソル キーは、ほかの Mac アプリと同じように動作します。もう一方のセットを選択しない限り、このセットが使用されます。
- \[Windows スタイル\] は、EmEditor for Windows のショートカット キーを Mac で可能な限りそのまま使用します。Ctrl は ⌘、Alt は ⌥ (Option) になり、Shift は ⇧ のままです。ファンクション キー、Home、End、Page Up、Page Down は Windows と同じように動作します。

このヘルプのコマンドのページでは、Windows のショートカット キーを「既定のショートカット」、\[Mac の既定\] のセットのショートカット キーを「既定のショートカット (Mac)」として表示しています。下の[表](#all-default-shortcuts)には、両方のセットを示します。

## 記号

記号 | キー
--|--
⌘ | Command
⌥ | Option
⇧ | Shift
⌃ | Control
⌫ | Delete (バックスペース)
⌦ | 前方削除 (このキーがないキーボードでは Fn+Delete)
↩ | Return
⇥ | Tab
← → ↑ ↓ | 矢印キー

## セットを選択するには

- スタート ウィンドウの \[ショートカット キー\] リストで \[Mac の既定\] または \[Windows スタイル\] を選択します。すべての構成のショートカット キーが、選択したセットにリセットされます。変更したショートカット キーが失われる場合は、先に確認メッセージが表示されます。
- 1 つの構成だけを変更するには、構成のプロパティの [\[キーボード\] ページ](../../dlg/properties/keyboard/index)を開き、\[リセット\] をクリックして、\[Mac の既定\] または \[Windows スタイル\] を選択します。

いずれかの構成のショートカット キーがセットと異なる場合、スタート ウィンドウではセットの名前の後に「(変更あり)」と表示されます。

Windows と同じように、構成のプロパティの \[キーボード\] ページで、任意のコマンドのショートカット キーを変更できます。\[ヘルプ\] メニューの \[キーボード マップ\] で、現在有効なショートカット キーの一覧を表示できます。

## 注意

- **macOS が使用するショートカット キー。** どちらのセットも、⌘Tab、⌘\`、⌘Space、⌃Space、⇧⌘Q、⌃⌘Q、⌥⌘D、⌃⌘D、スクリーンショットのキー (⇧⌘3、⇧⌘4、⇧⌘5)、および ⌃ と矢印キー (Mission Control) は使用しません。⌘Q は常に EmEditor を終了します。
- **\[Windows スタイル\] が macOS から引き継ぐショートカット キー。** \[Windows スタイル\] では、⌘H は \[EmEditor を非表示\] ではなく \[置換\]、⌘M は \[しまう\] ではなく \[次のスペル ミス\]、⌘. は \[対応するタグへ\] になります。EmEditor は、このセットを適用する前に、これらのショートカット キーを一覧表示します。
- **Option と文字キーは文字を入力します。** Mac では、⌥ と文字、数字、または記号のキーを押すと文字が入力されます (⌥2 は ™)。そのため、Alt とこれらのキーを使う Windows のショートカット キーは、どちらのセットでも ⌥⌘ を使用します。たとえば、Alt+N (\[番号\]) は ⌥⌘N です。
- **ファンクション キー。** Mac のノートブックでは、Fn を押すか、システム設定で変更しない限り、F1 から F12 は輝度、音量、メディアの操作に使用されます。よく使うコマンドには、\[Mac の既定\] のセットで ⌘ を使うショートカット キーもあります。macOS の既定では F11 は \[デスクトップを表示\] のため、\[レイアウト 1\] の F11 は、システム設定でこのキーを解放した場合にだけ動作します。
- **アクセント付きの文字。** \[Mac の既定\] のセットには、アクセントや特殊文字を挿入するコマンドのショートカット キーはありません。macOS では、⌥ を使うか (⌥E を押してから文字を押すとアキュート アクセント)、文字キーを押し続けて入力できるためです。
- **Emacs スタイルのキー。** ⌃A、⌃E、⌃F、⌃B、⌃N、⌃P、⌃D、⌃H など、macOS のテキスト システムのキーはエディターで動作します。
- **ほかの言語のキーボード。** ⌘] や ⌘; など、記号のキーを使うショートカット キーは、macOS がキーボード レイアウトにあるキーへ移します。

## すべての既定のショートカット キー {#all-default-shortcuts}

\[Mac の既定\] と \[Windows スタイル\] は、EmEditor for Mac の 2 つのセットです。最後の列には、比較のために EmEditor for Windows のショートカット キーを示します。1 つのコマンドに複数のショートカット キーがある場合は、コンマで区切っています。

### ファイル

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[Textを新規作成](../../cmd/file/file_new) | ⌘N | ⌘N | Ctrl+N
[開く](../../cmd/file/file_open) | ⌘O | ⌘O | Ctrl+O
[上書き保存](../../cmd/file/file_save) | ⌘S | ⌘S | Ctrl+S
[保存して閉じる](../../cmd/file/file_save_exit) | ⌃⌘W | ⌘E | Ctrl+E
[すべて保存して閉じる](../../cmd/file/save_exit_all) | ⌃⌥⌘W | ⇧⌘E | Ctrl+Shift+E
[閉じる](../../cmd/file/app_exit) | ⌘W | ⌘W, ⌘F4 | Ctrl+F4 または Ctrl+W
[すべて閉じる](../../cmd/file/exit_all) | ⌥⌘W | ⌥⌘W | Alt+Shift+X
[最も最近閉じたファイル](../../cmd/file/most_recent_closed_file) | ⇧⌘T | ⇧⌘T | Ctrl+Shift+T
[印刷](../../cmd/file/file_print) | ⌘P | ⌘P | Ctrl+P
[既定のワークスペースを保存](../../cmd/file/save_workspace) | ⌃⌘S | ⇧⌘0 | Ctrl+Shift+0
[既定のワークスペースを復元](../../cmd/file/load_workspace) | ⌥⌘0 | ⌥⌘0 | Alt+0

### 編集

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[元に戻す](../../cmd/edit/edit_undo) | ⌘Z | ⌘Z | Ctrl+Z または Alt+Backspace
[やり直し](../../cmd/edit/edit_redo) | ⇧⌘Z | ⌘Y | Ctrl+Y
[切り取り](../../cmd/edit/edit_cut) | ⌘X | ⌘X, ⇧⌦ | Ctrl+X または Shift+Delete
[コピー](../../cmd/edit/edit_copy) | ⌘C | ⌘C, ⌘Insert | Ctrl+C または Ctrl+Insert
[貼り付け](../../cmd/edit/edit_paste) | ⌘V | ⌘V, ⇧Insert | Ctrl+V または Shift+Insert
[クリップボードの履歴を表示](../../cmd/edit/clipboard_history) | ⇧⌘V | ⇧⌘V, ⇧⌘Insert | Ctrl+Shift+V, Ctrl+Shift+Insert
[システム既定エンコードで貼り付け](../../cmd/edit/edit_paste_ansi) | なし | なし | Alt+Ctrl+V
[改行コード付き貼り付け](../../cmd/edit/paste_return) | ⌘J | ⌘J | Ctrl+J
[引用付きコピーして選択解除](../../cmd/edit/edit_copy_prefix_deselect) | ⌥⌘C | ⌥⌘C | Ctrl+Shift+Q
[行の切り取り](../../cmd/edit/edit_cut_line) | ⌥⌘X | ⌘L | Ctrl+L
[行の削除](../../cmd/edit/delete_line) | ⇧⌘L | ⇧⌘L | Ctrl+Shift+L
[行の2重化](../../cmd/insert/duplicate_line) | ⌥⇧⌘↓ | ⇧⌘Y | Ctrl+Shift+Y
[1行上へ移動](../../cmd/edit/move_line_up) | ⌥⌘[ | ⇧⌘↑ | Ctrl+Shift+Up
[1行下へ移動](../../cmd/edit/move_line_down) | ⌥⌘] | ⇧⌘↓ | Ctrl+Shift+Down
[上に空行を挿入](../../cmd/insert/line_open_above) | ⇧↩ | ⇧↩ | Shift+Enter
[下に空行を挿入](../../cmd/insert/line_open_below) | ⇧⌘↩ | ⇧⌘↩ | Ctrl+Shift+Enter
[すべて選択](../../cmd/edit/edit_select_all) | ⌘A | ⌘A | Ctrl+A
[すべての文字列を選択](../../cmd/search/select_all_occurrences) | ⇧⌘A | ⇧⌘A | CTRL+Shift+A
[次の文字列を選択に追加](../../cmd/search/add_next_occurrence) | ⌘R | ⌘R | CTRL+R
[ジャンプ](../../cmd/edit/jump) | ⌘L | ⌘G | Ctrl+G
[戻る](../../cmd/edit/caret_back) | ⌃- | ⌥← | Alt+←
[進む](../../cmd/edit/caret_forward) | ⌃⇧- | ⌥→ | Alt+→
[最後に編集した位置へ移動](../../cmd/edit/move_last_edit) | ⌥⌘Z | ⇧⌘Z | Ctrl+Shift+Z
[ウィンドウを元の位置に戻す](../../cmd/window/restore_pos) | ⌘9 | ⌘9 | Ctrl + 9
[対応する括弧へ](../../cmd/edit/next_paren) | ⌃] | ⌘] | Ctrl+\]
[選択範囲を対応する括弧へ](../../cmd/edit/shift_next_paren) | ⌃⇧] | ⇧⌘] | Ctrl+Shift+\]
[対応するタグへ](../../cmd/edit/next_tag) | ⌃. | ⌘. | Ctrl+.
[選択範囲を対応するタグへ](../../cmd/edit/shift_next_tag) | ⌃⇧. | ⇧⌘. | Ctrl+Shift+.
[最後のコマンドの繰り返し](../../cmd/edit/repeat_last_command) | ⇧⌘R | ⇧⌘G | CTRL+Shift+G
[挿入/上書き](../../cmd/insert/insert) | Insert | Insert | Insert
[現在の構成のプロパティ](../../cmd/tools/customize) | ⌥⌘, | ⌥↩, ⌥⌘, | Alt+Enter

### 挿入

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[日付と時刻](../../cmd/insert/insert_date_time) | ⇧F5 | ⇧F5 | Shift+F5
[特殊文字を入力](../../cmd/insert/insert_control) | ⇧⌘I | ⇧⌘I | Ctrl + Shift + I
[絵文字を入力](../../cmd/insert/insert_emoji) | ⌃⌘Space | ⌃⌘Space | なし
[番号](../../cmd/insert/numbering) | ⌥⌘N | ⌥⌘N | ALT+N
[鋭アクセントを挿入](../../cmd/insert/insert_acute) | なし | ⌘' | CTRL+'
[低アクセントを挿入](../../cmd/insert/insert_grave) | なし | なし | CTRL+\`
[曲折アクセントを挿入](../../cmd/insert/insert_circumflex) | なし | ⇧⌘6 | CTRL+SHIFT+6
[ティルデを挿入](../../cmd/insert/insert_tilde) | なし | なし | CTRL+SHIFT+\`
[ウムラウトを挿入](../../cmd/insert/insert_diaeresis) | なし | ⇧⌘; | CTRL + SHIFT + ;
[セディーユを挿入](../../cmd/insert/insert_cedilla) | なし | なし | Ctrl+,
[輪を挿入](../../cmd/insert/insert_ring_above) | なし | ⇧⌘2 | CTRL+SHIFT+2
[合字を挿入](../../cmd/insert/insert_ligature) | なし | ⇧⌘7 | Ctrl+Shift+7
[斜線を挿入](../../cmd/insert/insert_stroke) | なし | ⌘/ | Ctrl+/
[キャロンを挿入](../../cmd/insert/insert_caron) | なし | ⌥⇧⌘6 | ALT+SHIFT+6
[マクロンを挿入](../../cmd/insert/insert_macron) | なし | なし | Alt + -
[コピーライトを挿入](../../cmd/insert/insert_copyright) | なし | なし | Alt+Ctrl+C
[登録商標を挿入](../../cmd/insert/insert_registered) | なし | ⌥⌘R | Alt+Ctrl+R
[商標を挿入](../../cmd/insert/insert_trademark) | なし | ⌥⌘T | Alt+Ctrl+T
[ユーロを挿入](../../cmd/insert/insert_euro) | なし | ⌥⌘E | Alt+Ctrl+E
[逆立ち感嘆符を挿入](../../cmd/insert/insert_inverted_exclamation) | なし | ⌥⇧⌘1 | Alt+Ctrl+Shift+1
[逆立ち疑問符を挿入](../../cmd/insert/insert_inverted_question) | なし | ⌥⇧⌘/ | Alt+Ctrl+Shift+/

### 変換

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[小文字に変換](../../cmd/convert/make_lower) | ⌘U | ⌘U | Ctrl+U
[大文字に変換](../../cmd/convert/make_upper) | ⇧⌘U | ⇧⌘U | Ctrl+Shift+U
[半角/全角変換](../../cmd/edit/convert) | ⌘T | ⌘T | Ctrl+T
[太字](../../cmd/edit/markdown_bold) | ⌘B | ⌘B | Ctrl+B
[文字コード値](../../cmd/view/watch_char_code) | ⌘I | ⌘I | Ctrl+I
[インデント](../../cmd/convert/indent) | ⌘] | なし | なし
[逆インデント](../../cmd/convert/unindent) | ⌘[ | ⇧⇥ | Shift+Tab

### ブックマーク

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[ブックマークを設定/解除](../../cmd/bookmarks/bookmark_toggle) | ⌘F2 | ⌘F2 | Ctrl+F2 または Ctrl+K, K
[このグループの次のブックマーク](../../cmd/bookmarks/bookmark_next) | F2 | F2 | F2
[このグループの前のブックマーク](../../cmd/bookmarks/bookmark_prev) | ⇧F2 | ⇧F2 | Shift+F2
[この文書のブックマークをクリア](../../cmd/bookmarks/bookmark_clear) | ⇧⌘F2 | ⇧⌘F2 | Ctrl+Shift+F2 または Ctrl+K, L

### 検索

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[検索](../../cmd/search/edit_find) | ⌘F | ⌘F | Ctrl+F
[次を検索](../../cmd/search/edit_repeat) | ⌘G, F3 | F3 | F3
[前を検索](../../cmd/search/edit_repeat_back) | ⇧⌘G, ⇧F3 | ⇧F3 | Shift+F3
[次の文字列を検索](../../cmd/search/find_next_word) | ⌥⌘G, ⌘F3 | ⌘F3 | Ctrl+F3
[前の文字列を検索](../../cmd/search/find_prev_word) | ⌥⇧⌘G, ⇧⌘F3 | ⇧⌘F3 | Ctrl+Shift+F3
[検索文字列の強調を解除](../../cmd/search/erase_find_hilite) | ⌥F3 | ⌥F3 | Alt+F3
[置換](../../cmd/search/edit_replace) | ⌥⌘F | ⌘H | Ctrl+H
[ファイルから検索](../../cmd/search/grep) | ⇧⌘F | ⇧⌘F | Ctrl+Shift+F
[ファイルから置換](../../cmd/search/replace_in_files) | ⌥⇧⌘F | ⇧⌘H | Ctrl+Shift+H
[検索ツール バーにフォーカスを設定する](../../cmd/search/focus_find_bar) | ⌘D | ⌘D | Ctrl+D
[フィルター ツール バーにフォーカスを設定する](../../cmd/search/focus_filter_bar) | ⇧⌘D | ⇧⌘D | Ctrl+Shift+D
[次の警告すべき/Unicode文字を検索](../../cmd/search/find_next_unicode) | F9 | F9 | F9
[前の警告すべき/Unicode文字を検索](../../cmd/search/find_prev_unicode) | ⇧F9 | ⇧F9 | Shift+F9
[Unicode文字の強調を解除](../../cmd/search/erase_unicode_hilite) | ⌥F9 | ⌥F9 | Alt+F9
[次のスペル ミス](../../cmd/edit/spell_next) | ⌘; | ⌘M | Ctrl+M
[前のスペル ミス](../../cmd/edit/spell_prev) | ⌥⌘; | ⇧⌘M | Ctrl+Shift+M
[次へジャンプ](../../cmd/edit/jump_next) | ⌘', F4 | F4 | F4
[前へジャンプ](../../cmd/edit/jump_prev) | ⇧⌘', ⇧F4 | ⇧F4 | SHIFT+F4
[タグ ジャンプ](../../cmd/edit/tag_jump) | ⌃⌘J, F10 | F10 | F10
[クイック起動](../../cmd/tools/search_all_commands) | ⌘K | ⌘K | CTRL+Q
[コマンドを検索](../../cmd/tools/ql_commands) | ⇧⌘C | ⇧⌘C | CTRL+SHIFT+C
[オプションを検索](../../cmd/tools/ql_options) | ⇧⌘O | ⇧⌘O | CTRL+SHIFT+O
[シンボルを検索](../../cmd/search/ql_symbols) | なし | なし | CTRL+SHIFT+S

### 表示とウィンドウ

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[折り返さない](../../cmd/view/wrap_none) | ⌘1 | ⌘1 | Ctrl+1
[指定文字数で折り返し](../../cmd/view/wrap_by_char) | ⌘2 | ⌘2 | Ctrl+2
[ウィンドウの右端で折り返し](../../cmd/view/wrap_by_window) | ⌘3 | ⌘3 | Ctrl+3
[ページの右端で折り返し](../../cmd/view/wrap_by_paper) | ⌘4 | ⌘4 | Ctrl+4
[フォント サイズをリセット](../../cmd/view/reset_font_size) | ⌘0 | ⌘0 | Ctrl+0
[アウトプット バー](../../cmd/view/view_output) | ⌥⌘2 | ⌥⌘2 | Alt+2
[レイアウト](../../cmd/view/layout1) | ⌃⌘L, F11 | F11 | F11
[構成の選択 (ポップアップ メニュー)](../../cmd/tools/config_popup) | ⇧F11 | ⇧F11 | SHIFT + F11
[カスタム バー オプション](../../cmd/window/pane_menu) | ⌥⌘. | ⌥⌘. | Alt+.
[分割](../../cmd/window/window_split) | ⌘F12 | ⌘F12 | Ctrl+F12
[分割の解除](../../cmd/window/window_delete_panes) | ⇧F12 | ⇧F12 | Shift+F12
[上下分割の切り替え](../../cmd/window/window_split_horz_toggle) | ⌥⌘- | ⌘- | Ctrl+-
[次のペイン](../../cmd/window/next_pane) | F6 | F6 | F6
[前のペイン](../../cmd/window/prev_pane) | ⇧F6 | ⇧F6 | Shift+F6
[次の文書](../../cmd/window/next_window) | ⌃⇥ | ⌃⇥ | Ctrl+Tab
[前の文書](../../cmd/window/prev_window) | ⌃⇧⇥ | ⌃⇧⇥ | Ctrl+Shift+Tab
[右の文書](../../cmd/window/right_doc) | ⇧⌘], ⌘F6 | ⌘F6 | Ctrl+F6
[左の文書](../../cmd/window/left_doc) | ⇧⌘[, ⇧⌘F6 | ⇧⌘F6 | Ctrl+Shift+F6
[ヘルプ トピックの検索](../../cmd/help/help_finder) | ⌘?, ⌘F1 | ⌘?, ⌘F1 | Ctrl+F1
[マクロ キーワードを検索](../../cmd/macros/macro_help_word) | F1 | F1 | F1

### 比較

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[次の変更](../../cmd/diff/compare_next) | ⌃⌘↓, F7 | F7 | F7
[前の変更](../../cmd/diff/compare_prev) | ⌃⌘↑, ⇧F7 | ⇧F7 | Shift+F7
[次の変更文字](../../cmd/diff/compare_next_char) | ⌘F7 | ⌘F7 | Ctrl+F7
[前の変更文字](../../cmd/diff/compare_prev_char) | ⇧⌘F7 | ⇧⌘F7 | Ctrl+Shift+F7
[再スキャン](../../cmd/diff/compare_rescan) | F5 | F5 | F5

### 選択

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[文字選択を開始](../../cmd/edit/select_char) | F8 | F8 | F8
[行選択を開始](../../cmd/edit/select_line) | ⌘F8 | ⌘F8 | Ctrl+F8
[箱型選択を開始](../../cmd/edit/select_box) | ⇧⌘F8 | ⇧⌘F8 | Ctrl+Shift+F8
[単語を選択](../../cmd/edit/select_word) | ⌥F8 | ⌥F8 | Alt+F8
[選択開始位置と終了位置を切り替える](../../cmd/edit/switch_start_end_select) | ⇧F8 | ⇧F8 | Shift + F8
[箱型選択範囲を1行上へ](../../cmd/edit/box_extend_up) | ⌃⇧↑ | ⌥⌘↑ | ALT+CTRL+UP
[箱型選択範囲を1行下へ](../../cmd/edit/box_extend_down) | ⌃⇧↓ | ⌥⌘↓ | ALT+CTRL+DOWN
[箱型選択範囲を1文字左へ](../../cmd/edit/box_extend_left) | ⌃⇧← | ⌥⌘← | ALT+CTRL+LEFT
[箱型選択範囲を1文字右へ](../../cmd/edit/box_extend_right) | ⌃⇧→ | ⌥⌘→ | ALT+CTRL+RIGHT
[複数選択から一番上の選択を解除](../../cmd/edit/cancel_top_sel) | ⌃⌥⌘↓ | ⌥⇧⌘↓ | Alt+Ctrl+Shift+下
[複数選択から一番下の選択を解除](../../cmd/edit/cancel_bottom_sel) | ⌃⌥⌘↑ | ⌥⇧⌘↑ | Alt+Ctrl+Shift+上
[選択のキャンセル](../../cmd/edit/escape) | Esc | Esc | Esc

### カーソル移動と削除

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[1文字左へ](../../cmd/edit/left) | ←, ⌃B | ←, ⌃B | Left
[1文字右へ](../../cmd/edit/right) | →, ⌃F | →, ⌃F | Right
[1行上へ](../../cmd/edit/up) | ↑, ⌃P | ↑, ⌃P | Up
[1行下へ](../../cmd/edit/down) | ↓, ⌃N | ↓, ⌃N | Down
[選択範囲を1文字左へ](../../cmd/edit/shift_left) | ⇧← | ⇧← | Shift+Left
[選択範囲を1文字右へ](../../cmd/edit/shift_right) | ⇧→ | ⇧→ | Shift+Right
[選択範囲を1行上へ](../../cmd/edit/shift_up) | ⇧↑ | ⇧↑ | Shift+Up
[選択範囲を1行下へ](../../cmd/edit/shift_down) | ⇧↓ | ⇧↓ | Shift+Down
[1単語左へ](../../cmd/edit/left_word) | ⌥← | ⌘← | Ctrl+Left
[1単語右へ](../../cmd/edit/right_word) | ⌥→ | ⌘→ | Ctrl+Right
[選択範囲を1単語左へ](../../cmd/edit/shift_left_word) | ⌥⇧← | ⇧⌘← | Ctrl+Shift+Left
[選択範囲を1単語右へ](../../cmd/edit/shift_right_word) | ⌥⇧→ | ⇧⌘→ | Ctrl+Shift+Right
[行頭またはテキスト開始へ](../../cmd/edit/home_text) | Home | Home | Home
[選択範囲を行頭またはテキスト開始へ](../../cmd/edit/shift_home_text) | ⇧Home | ⇧Home | Shift+Home
[行末へ](../../cmd/edit/end) | ⌘→, End | End | End
[選択範囲を行末へ](../../cmd/edit/shift_end) | ⇧⌘→, ⇧End | ⇧End | Shift+End
[行頭へ](../../cmd/edit/home) | ⌘← | ⌥⌘Home | Alt+Ctrl+Home
[論理行の行頭へ](../../cmd/edit/logical_home) | ⌥↑, ⌃A | ⌥Home | Alt+Home
[論理行の行末へ](../../cmd/edit/logical_end) | ⌥↓, ⌃E | ⌥End | Alt+End
[選択範囲を論理行の行頭へ](../../cmd/edit/shift_logical_home) | ⌥⇧↑ | ⌥⇧Home | Alt+Shift+Home
[選択範囲を論理行の行末へ](../../cmd/edit/shift_logical_end) | ⌥⇧↓ | ⌥⇧End | Alt+Shift+End
[前の論理行](../../cmd/edit/prev_logical_line) | ⌘Page Up | ⌘Page Up | Ctrl+Page Up
[次の論理行](../../cmd/edit/next_logical_line) | ⌘Page Down | ⌘Page Down | Ctrl+Page Down
[文頭へ](../../cmd/edit/top) | ⌘↑, ⌘Home | ⌘Home | Ctrl+Home
[文末へ](../../cmd/edit/bottom) | ⌘↓, ⌘End | ⌘End | Ctrl+End
[選択範囲を文頭へ](../../cmd/edit/shift_top) | ⇧⌘↑, ⇧⌘Home | ⇧⌘Home | Ctrl+Shift+Home
[選択範囲を文末へ](../../cmd/edit/shift_bottom) | ⇧⌘↓, ⇧⌘End | ⇧⌘End | Ctrl+Shift+End
[1ページ上へ](../../cmd/edit/pageup) | ⌥Page Up | Page Up | Page Up
[1ページ下へ](../../cmd/edit/pagedown) | ⌥Page Down | Page Down | Page Down
[選択範囲を1ページ上へ](../../cmd/edit/shift_pageup) | ⇧Page Up | ⇧Page Up | Shift+Page Up
[選択範囲を1ページ下へ](../../cmd/edit/shift_pagedown) | ⇧Page Down | ⇧Page Down | Shift+Page Down
[ウィンドウの上へ](../../cmd/edit/window_top) | ⌃⌥Page Up | ⌥Page Up | Alt+Page Up
[ウィンドウの下へ](../../cmd/edit/window_bottom) | ⌃⌥Page Down | ⌥Page Down | Alt+Page Down
[1行上へスクロール](../../cmd/window/scroll_up) | ⌥⌘↑ | ⌘↑ | Ctrl+Up
[1行下へスクロール](../../cmd/window/scroll_down) | ⌥⌘↓ | ⌘↓ | Ctrl+Down
[上端へ (セル選択モードのみ)](../../cmd/csv/top_edge) | なし | なし | Ctrl+Up (セル選択モードのみ)
[下端へ (セル選択モードのみ)](../../cmd/csv/bottom_edge) | なし | なし | Ctrl+Down (セル選択モードのみ)
[左端へ (セル選択モードのみ)](../../cmd/csv/left_edge) | なし | なし | Ctrl+Left (セル選択モードのみ)
[右端へ (セル選択モードのみ)](../../cmd/csv/right_edge) | なし | なし | Ctrl+Right (セル選択モードのみ)
[選択範囲を上端へ (セル選択モードのみ)](../../cmd/csv/shift_top_edge) | なし | なし | Ctrl+Shift+Up (セル選択モードのみ)
[選択範囲を下端へ (セル選択モードのみ)](../../cmd/csv/shift_bottom_edge) | なし | なし | Ctrl+Shift+Down (セル選択モードのみ)
[選択範囲を左端へ (セル選択モードのみ)](../../cmd/csv/shift_left_edge) | なし | なし | Ctrl+Shift+Left (セル選択モードのみ)
[選択範囲を右端へ (セル選択モードのみ)](../../cmd/csv/shift_right_edge) | なし | なし | Ctrl+Shift+Right (セル選択モードのみ)
[セル編集 (セル選択モードのみ)](../../cmd/csv/csv_edit_cell) | なし | なし | F2(セル選択モードのみ)
[値をクリア (セル選択モードのみ)](../../cmd/csv/clear_contents) | なし | なし | Delete (セル選択モードのみ)
[前のセル](../../cmd/csv/prev_cell) | ⌃⌥← | ⌥⇧← | Alt+Shift+Left
[次のセル](../../cmd/csv/next_cell) | ⌃⌥→ | ⌥⇧→ | Alt+Shift+Right
[前のノードへ](../../cmd/edit/outline_prev_node) | ⌃⌥↑ | ⌥↑ | Alt+Up
[次のノードへ](../../cmd/edit/outline_next_node) | ⌃⌥↓ | ⌥↓ | Alt+Down
[選択範囲を前のノードへ](../../cmd/edit/shift_prev_node) | ⌃⌥⇧↑ | ⌥⇧↑ | Alt+Shift+Up
[選択範囲を次のノードへ](../../cmd/edit/shift_next_node) | ⌃⌥⇧↓ | ⌥⇧↓ | Alt+Shift+Down
[左を1文字削除](../../cmd/edit/back) | ⌫, ⌃H | ⌫ | Backspace
[削除](../../cmd/edit/delete) | ⌦, ⌃D | ⌦, ⇧⌫ | Shift+Backspace または Delete
[単語左削除](../../cmd/edit/delete_left_word) | ⌥⌫ | ⌘⌫ | Ctrl+Backspace
[単語右削除](../../cmd/edit/delete_right_word) | ⌥⌦ | ⌘⌦ | Ctrl+Delete
[単語の削除](../../cmd/edit/delete_word) | ⌥⇧⌦ | ⇧⌘⌦ | Ctrl+Shift+Delete
[タブ挿入/インデント](../../cmd/edit/tab) | ⇥ | ⇥ | Tab
[タブの左移動/逆インデント](../../cmd/edit/shift_tab) | ⇧⇥ | なし | なし

### マクロ

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[マクロの記録/停止](../../cmd/macros/quick_macro_record) | ⌃⇧R | ⌃⇧R | Ctrl+Shift+R
[マクロの実行](../../cmd/macros/quick_macro_run) | ⌃⇧P | ⌃⇧P | Ctrl+Shift+P

### ツール

コマンド | Mac の既定 | Windows スタイル | EmEditor for Windows
--|--|--|--
[ツール ジョブの中止](../../cmd/tools/terminate_tool) | なし | なし | Ctrl+Break
[IMEオン/オフ](../../cmd/edit/toggle_ime) | なし | なし | Ctrl+F11
[ユーザー メニュー (1)](../../cmd/tools/user_menu1) | なし | なし | Ctrl+K
