# 構成のすべての設定

このページでは、[構成のプロパティ](../../dlg/properties/index)の各設定と、マクロで使用するプロパティの対応を示します。`cfg` は、`cfg = document.Config;` などで取得した [`Config` オブジェクト](index)です。設定を変更した後は、`cfg.Save();` で構成を保存してください。

このページにない設定には、対応するプロパティがありません。

## \[自動保存\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[自動保存\] | [`cfg.AutoSave.Enabled`](../auto_save_prop/enabled) |
| \[自動保存フォルダー\] | [`cfg.AutoSave.Folder`](../auto_save_prop/folder) |
| \[分ごと\] | [`cfg.AutoSave.Interval`](../auto_save_prop/interval) |
| \[同名のファイルが存在する場合はファイル名を変更する\] | [`cfg.AutoSave.RenameIfSameNameExists`](../auto_save_prop/rename_if_same_name_exists) |
| \[自動保存フォルダーに保存\] | [`cfg.AutoSave.SaveToFolder`](../auto_save_prop/save_to_folder) |

## \[バックアップ\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[バックアップ フォルダー\] | [`cfg.Backup.Folder`](../backup_prop/folder) |
| \[同名のファイルが存在する場合はファイル名を変更する\] | [`cfg.Backup.RenameIfSameNameExists`](../backup_prop/rename_if_same_name_exists) |
| \[バックアップをバックアップ フォルダーに保存\] | [`cfg.Backup.SaveToFolder`](../backup_prop/save_to_folder) |
| \[ごみ箱に保存できない場合、バックアップ フォルダーに保存\] | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../backup_prop/save_to_folder_if_recycle_failed) |
| \[バックアップを保存するファイルと同じフォルダーに保存\] | [`cfg.Backup.SaveToSameFolder`](../backup_prop/save_to_same_folder) |
| \[バックアップをごみ箱に保存\] | [`cfg.Backup.UseRecycleBin`](../backup_prop/use_recycle_bin) |

## \[表示\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[文字間\] | [`cfg.Display.CharacterSpace`](../display_prop/character_space) |
| \[行間\] | [`cfg.Display.LineSpace`](../display_prop/line_space) |
| \[引用マーク\] | [`cfg.Display.QuoteMarks`](../display_prop/quote_marks) |
| \[検索色\] | [`cfg.Display.SearchColors`](../display_prop/search_colors) |

## \[新規作成時の詳細\] ダイアログ ボックス

| 設定 | プロパティ |
| --- | --- |
| \[エンコード\] | [`cfg.FileNew.Encoding`](../file_new_prop/encoding) |
| \[初期フォルダー\] | [`cfg.FileNew.InitialFolder`](../file_new_prop/initial_folder) |
| \[改行コード\] | [`cfg.FileNew.ReturnMethod`](../file_new_prop/return_method) |
| \[初期フォルダーを設定\] | [`cfg.FileNew.SetInitialFolder`](../file_new_prop/set_initial_folder) |
| \[テンプレート ファイル\] | [`cfg.FileNew.TemplateFile`](../file_new_prop/template_file) |
| \[Unicodeサイン(BOM)を付ける\] | [`cfg.FileNew.UnicodeSignature`](../file_new_prop/unicode_signature) |
| \[テンプレートを使用\] | [`cfg.FileNew.UseTemplate`](../file_new_prop/use_template) |

## \[ファイル\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[外部で変更された時\] | [`cfg.File.CheckFileChanged`](../file_prop/check_file_changed) |
| \[すべて自動検出\] | [`cfg.File.DetectAll`](../file_prop/detect_all) |
| \[HTML/XMLのCharsetを検出\] | [`cfg.File.DetectCharset`](../file_prop/detect_charset) |
| \[検出するCSV\] (1) | [`cfg.File.DetectCSV`](../file_prop/detect_csv) |
| \[検出するCSV\] (2) | [`cfg.File.DetectTSV`](../file_prop/detect_tsv) |
| \[検出するCSV\] (3) | [`cfg.File.DetectDSV`](../file_prop/detect_dsv) |
| \[Unicodeサイン(BOM)を検出\] | [`cfg.File.DetectUnicodeSignature`](../file_prop/detect_unicode_signature) |
| \[UTF-8を自動検出\] | [`cfg.File.DetectUTF8`](../file_prop/detect_utf8) |
| \[開く時のエンコード\] | [`cfg.File.Encoding`](../file_prop/encoding) |
| \[非アクティブ時フルパスにしない\] | [`cfg.File.NoFullPathIfNotActive`](../file_prop/no_full_path_if_not_active) |
| \[メモ帳互換の日誌作成\] | [`cfg.File.NotepadDiary`](../file_prop/notepad_diary) |
| \[改行コードが不統一ファイルで警告\] | [`cfg.File.PromptInconsistentReturns`](../file_prop/prompt_inconsistent_returns) |
| \[変換できない不正な文字で警告\] | [`cfg.File.PromptInvalid`](../file_prop/prompt_invalid) |
| \[Null文字を含むファイルで警告\] | [`cfg.File.PromptNull`](../file_prop/prompt_null) |
| \[ファイル名をフルパスで表示\] | [`cfg.File.ShowFullPath`](../file_prop/show_full_path) |
| \[既定の拡張子\] | [`cfg.FileSave.DefaultExtension`](../file_save_prop/default_extension) |

## \[保存時の詳細\] ダイアログ ボックス

| 設定 | プロパティ |
| --- | --- |
| \[変更がなくても保存を有効\] | [`cfg.FileSave.AlwaysEnabled`](../file_save_prop/always_enabled) |
| \[保存時、空のファイルは削除\] | [`cfg.FileSave.DeleteEmpty`](../file_save_prop/delete_empty) |
| \[行末の空白を削除\] | [`cfg.FileSave.DeleteSpacesAtEnd`](../file_save_prop/delete_spaces_at_end) |
| \[エンコード\] | [`cfg.FileSave.Encoding`](../file_save_prop/encoding) |
| \[保存時、改行コードを挿入\] | [`cfg.FileSave.InsertReturns`](../file_save_prop/insert_returns) |
| \[自動的に無題の文書に名前を付ける\] | [`cfg.FileSave.NameUntitled`](../file_save_prop/name_untitled) |
| \[名前による実体参照を使用する\] | [`cfg.FileSave.NamedEntity`](../file_save_prop/named_entity) |
| \[Unicode文字をHTML/XMLの文字参照として保存\] | [`cfg.FileSave.NumericEntity`](../file_save_prop/numeric_entity) |
| \[名前を変更時、以前のファイルを削除で警告\] | [`cfg.FileSave.PromptRename`](../file_save_prop/prompt_rename) |
| \[Unicode文字をシステム既定エンコード保存で警告\] | [`cfg.FileSave.PromptUnicode`](../file_save_prop/prompt_unicode) |
| \[改行コード\] | [`cfg.FileSave.ReturnMethod`](../file_save_prop/return_method) |
| \[保存時、タブをスペースに変換\] | [`cfg.FileSave.TabsAsSpaces`](../file_save_prop/tabs_as_spaces) |
| \[Unicodeサイン(BOM)を付ける\] | [`cfg.FileSave.UnicodeSignature`](../file_save_prop/unicode_signature) |

## \[フォントの設定\] ダイアログ ボックス

| 設定 | プロパティ |
| --- | --- |
| \[印刷フォントに表示フォントを使用\] | [`cfg.Font.SameFontPrint`](../font_prop/same_font_print) |
| \[通常のプリンター用フォントも含める\] | [`cfg.Font.UsePrinterFont`](../font_prop/use_printer_font) |

## \[基本\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[制御文字の入力を許可\] | [`cfg.General.AllowControlCharacter`](../general_prop/allow_control_character) |
| \[行、桁の表示方法\] | [`cfg.General.LineColumnMode`](../general_prop/line_column_mode) |
| \[0から始まる行、桁の番号を表示\] | [`cfg.General.LineNumbersZeroBase`](../general_prop/line_numbers_zero_base) |
| \[普通行の文字数\] | [`cfg.General.MarginNormal`](../general_prop/margin_normal) |
| \[引用行の文字数\] | [`cfg.General.MarginQuote`](../general_prop/margin_quote) |
| \[ウィンドウ左端に空白を入れない\] | [`cfg.General.NoSpaceEdge`](../general_prop/no_space_edge) |
| \[かな漢字変換を起動\] | [`cfg.General.OpenIME`](../general_prop/open_ime) |
| \[常にシステム既定エンコードで貼り付け\] | [`cfg.General.PasteAnsi`](../general_prop/paste_ansi) |
| \[クリップボードで改行コードを保持\] | [`cfg.General.PreserveReturnsClipboard`](../general_prop/preserve_returns_clipboard) |
| \[引用マーク\] | [`cfg.General.QuoteCharacter`](../general_prop/quote_character) |
| \[行番号を表示\] | [`cfg.General.ShowLineNumbers`](../general_prop/show_line_numbers) |
| \[ページ番号を表示\] | [`cfg.General.ShowPage`](../general_prop/show_page) |
| \[ルーラーを表示\] | [`cfg.General.ShowRuler`](../general_prop/show_ruler) |
| \[フリー カーソル モード\] | [`cfg.General.VirtualSpace`](../general_prop/virtual_space) |
| \[折り返し方法\] | [`cfg.General.WrapMode`](../general_prop/wrap_mode) |

## \[強調(1)\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[強調文字列を有効にする\] | [`cfg.Highlight.Enabled`](../highlight_prop/enabled) |
| \[タグ開始\] | [`cfg.Highlight.TagBegin`](../highlight_prop/tag_begin) |
| \[タグ終了\] | [`cfg.Highlight.TagEnd`](../highlight_prop/tag_end) |

## \[強調(2)\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[括弧/引用符の自動補完\] | [`cfg.Highlight.AutoCompleteBrackets`](../highlight_prop/auto_complete_brackets) |
| \[コメント\] - \[開始\] | [`cfg.Highlight.CommentBegin`](../highlight_prop/comment_begin) |
| \[コメント\] - \[終了\] | [`cfg.Highlight.CommentEnd`](../highlight_prop/comment_end) |
| \[引用符に囲まれた文字列\] - \[エスケープ文字\] | [`cfg.Highlight.EscapeCharacter`](../highlight_prop/escape_character) |
| \[対応する括弧を強調する\] | [`cfg.Highlight.HighlightMatchingBrackets`](../highlight_prop/highlight_matching_brackets) |
| \[対応するタグを強調する\] | [`cfg.Highlight.HighlightMatchingTag`](../highlight_prop/highlight_matching_tag) |
| \[コメント\] - \[行コメント\] (1) | [`cfg.Highlight.LineComment1`](../highlight_prop/line_comment1) |
| \[コメント\] - \[行コメント\] (2) | [`cfg.Highlight.LineComment2`](../highlight_prop/line_comment2) |
| \[引用符に囲まれた文字列\] - \[次の行へ続く\] | [`cfg.Highlight.QuoteContinue`](../highlight_prop/quote_continue) |
| \[引用符に囲まれた文字列\] - \[2重引用符\] | [`cfg.Highlight.QuoteDouble`](../highlight_prop/quote_double) |
| \[引用符に囲まれた文字列\] - \[1重引用符\] | [`cfg.Highlight.QuoteSingle`](../highlight_prop/quote_single) |
| \[スクリプト\] - \[開始\] | [`cfg.Highlight.ScriptBegin`](../highlight_prop/script_begin) |
| \[スクリプト\] - \[終了\] | [`cfg.Highlight.ScriptEnd`](../highlight_prop/script_end) |
| \[特別な構文\] | [`cfg.Highlight.SpecialSyntax`](../highlight_prop/special_syntax) |

## \[リンク\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[アクティブな文字列\] - \[HTML文字参照\] | [`cfg.Highlight.HighlightCharRef`](../highlight_prop/highlight_char_ref) |
| \[URIとメール アドレスに全角Unicode文字を含めることができる\] | [`cfg.Link.DBCharURL`](../link_prop/dbc_har_url) |
| \[ダブル クリックのみ有効\] | [`cfg.Link.DoubleClickOnly`](../link_prop/double_click_only) |
| \[URIとメール アドレスに半角Unicode文字を含めることができる\] | [`cfg.Link.KanaURL`](../link_prop/kana_url) |
| \[認識する文字\] | [`cfg.Link.URLCharacters`](../link_prop/url_characters) |
| \[最後に認識されない文字\] | [`cfg.Link.URLCharactersNotEnd`](../link_prop/url_characters_not_end) |

## \[タブ/インデント\] ダイアログ ボックス

| 設定 | プロパティ |
| --- | --- |
| \[自動インデントを有効にする\] | [`cfg.Indent.AutoIndent`](../indent_prop/auto_indent) |
| \[インデント開始\] | [`cfg.Indent.Begin`](../indent_prop/begin) |
| \[インデント終了\] | [`cfg.Indent.End`](../indent_prop/end) |
| \[ステートメント終了\] | [`cfg.Indent.EndOfStatement`](../indent_prop/end_of_statement) |
| \[次の行の後は無視 (正規表現)\] | [`cfg.Indent.IgnoreAfter`](../indent_prop/ignore_after) |
| \[インデントの桁数\] | [`cfg.Indent.IndentColumns`](../indent_prop/indent_columns) |
| \[タブの代わりに空白を挿入\] | [`cfg.Indent.InsertSpaces`](../indent_prop/insert_spaces) |
| \[正規表現を使用する\] | [`cfg.Indent.RegExp`](../indent_prop/reg_exp) |
| \[タブの桁数\] | [`cfg.Indent.TabColumns`](../indent_prop/tab_columns) |
| \[折り返しインデント\] | [`cfg.Indent.WrapIndent`](../indent_prop/wrap_indent) |

## \[言語サーバー\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[言語サーバー プロトコルを有効にする\] | [`cfg.LanguageServer.Enabled`](../language_server_prop/enabled) |
| \[入力候補一覧を表示する\] | [`cfg.LanguageServer.ShowCompletionList`](../language_server_prop/show_completion_list) |
| \[ポイントした時、ツール チップを表示する\] | [`cfg.LanguageServer.ShowTooltip`](../language_server_prop/show_tooltip) |
| \[文書タイプ\] | [`cfg.LanguageServer.Type`](../language_server_prop/type) |

## \[記号\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[CRとLFを区別して表示\] | [`cfg.Mark.CrLfDifferent`](../mark_prop/cr_lf_different) |
| \[制御文字を表示\] | [`cfg.Mark.ShowControlCharacters`](../mark_prop/show_control_characters) |
| \[全角空白表示\] | [`cfg.Mark.ShowDBSpaces`](../mark_prop/show_db_spaces) |
| \[EOF表示\] | [`cfg.Mark.ShowEOF`](../mark_prop/show_eof) |
| \[インデント ガイドを表示\] | [`cfg.Mark.ShowIndentGuides`](../mark_prop/show_indent_guides) |
| \[改行コード表示\] | [`cfg.Mark.ShowReturns`](../mark_prop/show_returns) |
| \[半角空白表示\] | [`cfg.Mark.ShowSpaces`](../mark_prop/show_spaces) |
| \[タブ表示\] | [`cfg.Mark.ShowTabs`](../mark_prop/show_tabs) |
| \[ユーザー定義ガイドを表示\] | [`cfg.Mark.ShowUserDefinedGuides`](../mark_prop/show_user_defined_guides) |

## \[分割禁止単語\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[分割禁止単語の処理を有効にする\] | [`cfg.NoWrap.Enabled`](../no_wrap_prop/enabled) |

## \[印刷\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[区切り線を引く\] | [`cfg.Print.DrawSeparatingLines`](../print_prop/draw_separating_lines) |
| \[フッター\] | [`cfg.Print.Footer`](../print_prop/footer) |
| \[ヘッダー\] | [`cfg.Print.Header`](../print_prop/header) |
| \[色と下線を無効にする\] | [`cfg.Print.IgnoreColor`](../print_prop/ignore_color) |
| \[行間隔\] | [`cfg.Print.LineSpace`](../print_prop/line_space) |
| \[行番号を印刷\] | [`cfg.Print.ShowLineNumbers`](../print_prop/show_line_numbers) |
| \[印刷時ページの右端で折り返す\] | [`cfg.Print.WrapPage`](../print_prop/wrap_page) |

## \[スクロール\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[2行スクロール\] | [`cfg.Scroll.DoubleLineScroll`](../scroll_prop/double_line_scroll) |
| \[カーソル移動の高速化\] | [`cfg.Scroll.FastCursorMove`](../scroll_prop/fast_cursor_move) |
| \[半ページ スクロール\] | [`cfg.Scroll.HalfPage`](../scroll_prop/half_page) |
| \[水平スクロール バー\] | [`cfg.Scroll.HorizontalBar`](../scroll_prop/horizontal_bar) |
| \[水平グリッド\] | [`cfg.Scroll.HorizontalGrid`](../scroll_prop/horizontal_grid) |
| \[水平罫線\] | [`cfg.Scroll.HorizontalLine`](../scroll_prop/horizontal_line) |
| \[1頁の水平スクロールを常に有効\] | [`cfg.Scroll.HorizontalPage`](../scroll_prop/horizontal_page) |
| \[スクロールでカーソルも移動\] | [`cfg.Scroll.MoveCursorScroll`](../scroll_prop/move_cursor_scroll) |
| \[アクティブ ペインの中だけスクロール バーを表示\] | [`cfg.Scroll.ShowOnlyActive`](../scroll_prop/show_only_active) |
| \[スムーズ スクロール\] | [`cfg.Scroll.Smooth`](../scroll_prop/smooth) |
| \[速度\] | [`cfg.Scroll.SmoothSpeed`](../scroll_prop/smooth_speed) |
| \[垂直スクロール バー\] | [`cfg.Scroll.VerticalBar`](../scroll_prop/vertical_bar) |
| \[垂直罫線\] | [`cfg.Scroll.VerticalLine`](../scroll_prop/vertical_line) |
| \[1頁の垂直スクロールを常に有効\] | [`cfg.Scroll.VerticalPage`](../scroll_prop/vertical_page) |

## \[スペル チェック\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[キャメル ケースに対応\] | [`cfg.Spell.CamelCase`](../spell_prop/camelcase) |
| \[コメント\] | [`cfg.Spell.Comment`](../spell_prop/comment) |
| \[2重引用符で囲まれた文字列\] | [`cfg.Spell.DoubleQuotes`](../spell_prop/doublequotes) |
| \[スペル チェックを行う\] | [`cfg.Spell.Enabled`](../spell_prop/enabled) |
| \[強調文字列\] | [`cfg.Spell.Highlight`](../spell_prop/highlight) |
| \[ハイパーリンク\] | [`cfg.Spell.Hyperlink`](../spell_prop/hyperlink) |
| \[タグ\] | [`cfg.Spell.InTag`](../spell_prop/intag) |
| \[引用マークで始まる行\] | [`cfg.Spell.Quote`](../spell_prop/quote) |
| \[上記以外\] | [`cfg.Spell.Rest`](../spell_prop/rest) |
| \[スクリプト\] | [`cfg.Spell.Script`](../spell_prop/script) |
| \[1重引用符で囲まれた文字列\] | [`cfg.Spell.SingleQuotes`](../spell_prop/singlequotes) |

## \[禁則文字\] ページ

| 設定 | プロパティ |
| --- | --- |
| \[禁則処理を行う\] | [`cfg.Wrap.Kinsoku`](../wrap_prop/kinsoku) |
| \[行頭禁則文字\] | [`cfg.Wrap.KinsokuBegin`](../wrap_prop/kinsoku_begin) |
| \[行末禁則文字\] | [`cfg.Wrap.KinsokuEnd`](../wrap_prop/kinsoku_end) |
| \[欧文ワード ラップを行う\] | [`cfg.Wrap.WordWrap`](../wrap_prop/word_wrap) |
| \[記号の後の折り返しを有効にする\] | [`cfg.Wrap.WordWrapAfterMarks`](../wrap_prop/word_wrap_after_marks) |

## 一覧

次のプロパティはコレクションです。コレクションには、色、フォント、単語、ショートカット キーごとに 1 つの項目があります。

| 一覧 | プロパティ |
| --- | --- |
| 色 | [`cfg.Display.ColorList`](../display_prop/color_list) |
| 検索した文字列の色 | [`cfg.Display.SearchList`](../display_prop/search_list) |
| 表示用のフォント | [`cfg.Font.DisplayList`](../font_prop/display_list) |
| 印刷用のフォント | [`cfg.Font.PrintList`](../font_prop/print_list) |
| 強調表示する単語 | [`cfg.Highlight.List`](../highlight_prop/list) |
| ショートカット キー | [`cfg.Keyboard.List`](../keyboard_prop/list) |
| 行末で分割しない単語 | [`cfg.NoWrap.List`](../no_wrap_prop/list) |

## 関連項目

- [設定を取得、変更する (チュートリアル)](../tutorial/tutorial_settings)
