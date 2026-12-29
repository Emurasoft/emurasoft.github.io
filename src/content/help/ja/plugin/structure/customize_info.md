# CCustomizeInfo クラス

[構成](../../howto/customize/config_select)のプロパティを表します。`plugin.h` で定義されています。 {{win}}

この構造体を直接使用するメッセージはありません。プラグインは、[フレームワーク](../framework/index)の `GetProfileBinary` で読み取り、`WriteProfileBinary` で書き込みます。書き込んだ後は、[`Editor_LoadConfigW`](../macro/editor_loadconfigw) を呼び出します。例については、[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。

```cpp
CCustomizeInfo cust;   // コンストラクターがすべてのメンバーを 0 に設定する
GetProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD );
```

2 番目のパラメーターは、`L"Text"` などの構成の名前です。

## この方法では読み取れないメンバー

`SIZE_OF_CUSTOMIZE_INFO_OLD` には、`m_szMultiCommentEnd` までのすべてのメンバーが含まれます。ただし、次のメンバーは別の場所に保存されるため、`GetProfileBinary` では取得できず、空のままになります。

- `m_szRegexIgnoreIndent`、`m_szRegexIndentBegin`、`m_szRegexIndentEnd`、`m_szRegexIndentStatement`
- `m_szNewLineComment1`、`m_szNewLineComment2`
- `m_szInitialFolder`、`m_szTemplateFile`

これらの値が必要な場合は、下の表にあるマクロのプロパティを使用してください。

## メンバー

各表の見出しは、[構成のプロパティ](../../dlg/properties/index)のページの名前です。最後の列は、マクロの `Config` オブジェクトのプロパティです。設定の説明は、プロパティのページにあります。表にないメンバーは、現在使用されていないか、予約されています。変更しないでください。

### \[基本\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nWrapMode` | BYTE | \[折り返し方法\] | [`cfg.General.WrapMode`](../../macro/general_prop/wrap_mode) |
| `m_nMarginNormal` | int | \[普通行の文字数\] | [`cfg.General.MarginNormal`](../../macro/general_prop/margin_normal) |
| `m_nMarginQuote` | int | \[引用行の文字数\] | [`cfg.General.MarginQuote`](../../macro/general_prop/margin_quote) |
| `m_bPasteAnsi` | bool | \[常にシステム既定エンコードで貼り付け\] | [`cfg.General.PasteAnsi`](../../macro/general_prop/paste_ansi) |
| `m_bNoSpaceEdge` | bool | \[ウィンドウ左端に空白を入れない\] | [`cfg.General.NoSpaceEdge`](../../macro/general_prop/no_space_edge) |
| `m_bVirtualSpace` | bool | \[フリー カーソル モード\] | [`cfg.General.VirtualSpace`](../../macro/general_prop/virtual_space) |
| `m_byteShowLineNum` | BYTE | \[行番号を表示\]、\[0から始まる行、桁の番号を表示\] | [`cfg.General.ShowLineNumbers`](../../macro/general_prop/show_line_numbers)、[`cfg.General.LineNumbersZeroBase`](../../macro/general_prop/line_numbers_zero_base) |
| `m_bShowLogicalLine` | BYTE | \[行、桁の表示方法\] | [`cfg.General.LineColumnMode`](../../macro/general_prop/line_column_mode) |
| `m_bShowRuler` | bool | \[ルーラーを表示\] | [`cfg.General.ShowRuler`](../../macro/general_prop/show_ruler) |
| `m_bControlIME` | bool | \[かな漢字変換を起動\] | [`cfg.General.OpenIME`](../../macro/general_prop/open_ime) |
| `m_bAllowCtrlChars` | bool | \[制御文字の入力を許可\] | [`cfg.General.AllowControlCharacter`](../../macro/general_prop/allow_control_character) |
| `m_bShowPage` | bool | \[ページ番号を表示\] | [`cfg.General.ShowPage`](../../macro/general_prop/show_page) |
| `m_bNoChangeCrLf` | bool | \[クリップボードで改行コードを保持\] | [`cfg.General.PreserveReturnsClipboard`](../../macro/general_prop/preserve_returns_clipboard) |
| `m_szPrefix[MAX_PREFIX_LENGTH]` | WCHAR | \[引用マーク\] | [`cfg.General.QuoteCharacter`](../../macro/general_prop/quote_character) |

### \[強調(1)\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_byteDefHighlight` | BYTE | 強調表示するキーワードの種類 | - |
| `m_bHilite` | bool | \[強調文字列を有効にする\] | [`cfg.Highlight.Enabled`](../../macro/highlight_prop/enabled) |
| `m_chTagLeft` | WCHAR | \[タグ開始\] | [`cfg.Highlight.TagBegin`](../../macro/highlight_prop/tag_begin) |
| `m_chTagRight` | WCHAR | \[タグ終了\] | [`cfg.Highlight.TagEnd`](../../macro/highlight_prop/tag_end) |

### \[強調(2)\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_wParenPairBits` | WORD | \[対応する括弧\] | - |
| `m_bAutoCompleteParen` | bool | \[括弧/引用符の自動補完\] | [`cfg.Highlight.AutoCompleteBrackets`](../../macro/highlight_prop/auto_complete_brackets) |
| `m_nSpecialSyntax` | BYTE | \[特別な構文\] | [`cfg.Highlight.SpecialSyntax`](../../macro/highlight_prop/special_syntax) |
| `m_chEscape` | WCHAR | \[引用符に囲まれた文字列\] - \[エスケープ文字\] | [`cfg.Highlight.EscapeCharacter`](../../macro/highlight_prop/escape_character) |
| `m_bHighlightMatchingTag` | bool | \[対応するタグを強調する\] | [`cfg.Highlight.HighlightMatchingTag`](../../macro/highlight_prop/highlight_matching_tag) |
| `m_bHiliteCorresParen` | bool | \[対応する括弧を強調する\] | [`cfg.Highlight.HighlightMatchingBrackets`](../../macro/highlight_prop/highlight_matching_brackets) |
| `m_bQuoteType` | BYTE | \[引用符に囲まれた文字列\] - \[1重引用符\]、\[引用符に囲まれた文字列\] - \[2重引用符\]、\[引用符に囲まれた文字列\] - \[次の行へ続く\] | [`cfg.Highlight.QuoteSingle`](../../macro/highlight_prop/quote_single)、[`cfg.Highlight.QuoteDouble`](../../macro/highlight_prop/quote_double)、[`cfg.Highlight.QuoteContinue`](../../macro/highlight_prop/quote_continue) |
| `m_szScriptBegin[MAX_SCRIPT_BEGIN]` | WCHAR | \[スクリプト\] - \[開始\] | [`cfg.Highlight.ScriptBegin`](../../macro/highlight_prop/script_begin) |
| `m_szScriptEnd[MAX_SCRIPT_END]` | WCHAR | \[スクリプト\] - \[終了\] | [`cfg.Highlight.ScriptEnd`](../../macro/highlight_prop/script_end) |
| `m_szMultiCommentBegin[MAX_MULTI_COMMENT_BEGIN]` | WCHAR | \[コメント\] - \[開始\] | [`cfg.Highlight.CommentBegin`](../../macro/highlight_prop/comment_begin) |
| `m_szMultiCommentEnd[MAX_MULTI_COMMENT_END]` | WCHAR | \[コメント\] - \[終了\] | [`cfg.Highlight.CommentEnd`](../../macro/highlight_prop/comment_end) |
| `m_szNewLineComment1[MAX_NEW_LINE_COMMENT]` | WCHAR | \[コメント\] - \[行コメント\] (1) | [`cfg.Highlight.LineComment1`](../../macro/highlight_prop/line_comment1) |
| `m_szNewLineComment2[MAX_NEW_LINE_COMMENT]` | WCHAR | \[コメント\] - \[行コメント\] (2) | [`cfg.Highlight.LineComment2`](../../macro/highlight_prop/line_comment2) |

### \[表示\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nLineSpace` | char | \[行間\] | [`cfg.Display.LineSpace`](../../macro/display_prop/line_space) |
| `m_nCharSpace` | char | \[文字間\] | [`cfg.Display.CharacterSpace`](../../macro/display_prop/character_space) |
| `m_nMaxFindHilite` | int | \[検索色\] | [`cfg.Display.SearchColors`](../../macro/display_prop/search_colors) |
| `m_szPrefixList[MAX_PREFIX_LIST]` | WCHAR | \[引用マーク\] | [`cfg.Display.QuoteMarks`](../../macro/display_prop/quote_marks) |

### \[フォントの設定\] ダイアログ ボックス

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_alfScreen[MAX_CHARSET]` | LOGFONTW | 表示フォント | - |
| `m_alfPrint[MAX_CHARSET]` | LOGFONTW | 印刷フォント | - |
| `m_bFixedPitchFont` | bool | \[固定幅フォントのみ表示\] | - |
| `m_bUsePrinterFont` | bool | \[通常のプリンター用フォントも含める\] | [`cfg.Font.UsePrinterFont`](../../macro/font_prop/use_printer_font) |
| `m_bSameFontPrint` | bool | \[印刷フォントに表示フォントを使用\] | [`cfg.Font.SameFontPrint`](../../macro/font_prop/same_font_print) |

### \[リンク\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nAS` | UINT | \[アクティブな文字列\] - \[HTML文字参照\]とその他のオプション | [`cfg.Highlight.HighlightCharRef`](../../macro/highlight_prop/highlight_char_ref) |
| `m_bRememberVisitedLinks` | bool | \[表示済みリンクを記憶する\] | - |
| `m_abUrlChar[128]` | BYTE | \[認識する文字\]、\[最後に認識されない文字\] | [`cfg.Link.URLCharacters`](../../macro/link_prop/url_characters)、[`cfg.Link.URLCharactersNotEnd`](../../macro/link_prop/url_characters_not_end) |
| `m_bLinkDblclick` | bool | \[ダブル クリックのみ有効\] | [`cfg.Link.DoubleClickOnly`](../../macro/link_prop/double_click_only) |
| `m_bDBCharUrl` | bool | \[URIとメール アドレスに全角Unicode文字を含めることができる\] | [`cfg.Link.DBCharURL`](../../macro/link_prop/dbc_har_url) |
| `m_bKanaUrl` | bool | \[URIとメール アドレスに半角Unicode文字を含めることができる\] | [`cfg.Link.KanaURL`](../../macro/link_prop/kana_url) |

### \[タブ/インデント\] ダイアログ ボックス

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nTabSpace` | int | \[タブの桁数\] | [`cfg.Indent.TabColumns`](../../macro/indent_prop/tab_columns) |
| `m_bInsertSpacesTab` | bool | \[タブの代わりに空白を挿入\] | [`cfg.Indent.InsertSpaces`](../../macro/indent_prop/insert_spaces) |
| `m_chIndentBegin` | WCHAR | \[インデント開始\] | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_chIndentEnd` | WCHAR | \[インデント終了\] | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_chEndOfStatement` | WCHAR | \[ステートメント終了\] | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |
| `m_nIndentSpace` | int | \[インデントの桁数\] | [`cfg.Indent.IndentColumns`](../../macro/indent_prop/indent_columns) |
| `m_bRegexIndent` | BYTE | \[正規表現を使用する\] | [`cfg.Indent.RegExp`](../../macro/indent_prop/reg_exp) |
| `m_bAutoIndent` | bool | \[自動インデントを有効にする\] | [`cfg.Indent.AutoIndent`](../../macro/indent_prop/auto_indent) |
| `m_bWrapIndent` | BYTE | \[折り返しインデント\] | [`cfg.Indent.WrapIndent`](../../macro/indent_prop/wrap_indent) |
| `m_szRegexIgnoreIndent[MAX_REGEX_INDENT]` | WCHAR | \[次の行の後は無視 (正規表現)\] | [`cfg.Indent.IgnoreAfter`](../../macro/indent_prop/ignore_after) |
| `m_szRegexIndentBegin[MAX_REGEX_INDENT]` | WCHAR | \[インデント開始\] | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_szRegexIndentEnd[MAX_REGEX_INDENT]` | WCHAR | \[インデント終了\] | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_szRegexIndentStatement[MAX_REGEX_INDENT]` | WCHAR | \[ステートメント終了\] | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |

### \[禁則文字\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_bWordWrap` | bool | \[欧文ワード ラップを行う\] | [`cfg.Wrap.WordWrap`](../../macro/wrap_prop/word_wrap) |
| `m_bKinsokuWrap` | bool | \[禁則処理を行う\] | [`cfg.Wrap.Kinsoku`](../../macro/wrap_prop/kinsoku) |
| `m_bWordWrapMark` | bool | \[記号の後の折り返しを有効にする\] | [`cfg.Wrap.WordWrapAfterMarks`](../../macro/wrap_prop/word_wrap_after_marks) |
| `m_szKinsokuBegin[MAX_KINSOKU_BEGIN]` | WCHAR | \[行頭禁則文字\] | [`cfg.Wrap.KinsokuBegin`](../../macro/wrap_prop/kinsoku_begin) |
| `m_szKinsokuEnd[MAX_KINSOKU_END]` | WCHAR | \[行末禁則文字\] | [`cfg.Wrap.KinsokuEnd`](../../macro/wrap_prop/kinsoku_end) |

### \[分割禁止単語\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_bFaceWrap` | bool | \[分割禁止単語の処理を有効にする\] | [`cfg.NoWrap.Enabled`](../../macro/no_wrap_prop/enabled) |

### \[記号\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_bShowUserDefinedGuides` | bool | \[ユーザー定義ガイドを表示\] | [`cfg.Mark.ShowUserDefinedGuides`](../../macro/mark_prop/show_user_defined_guides) |
| `m_bTrackChanges` | bool | \[変更/保存された行を強調表示\] | - |
| `m_bShowIndentGuides` | bool | \[インデント ガイドを表示\] | [`cfg.Mark.ShowIndentGuides`](../../macro/mark_prop/show_indent_guides) |
| `m_bShowEOF` | bool | \[EOF表示\] | [`cfg.Mark.ShowEOF`](../../macro/mark_prop/show_eof) |
| `m_bShowCR` | bool | \[改行コード表示\] | [`cfg.Mark.ShowReturns`](../../macro/mark_prop/show_returns) |
| `m_bShowTab` | bool | \[タブ表示\] | [`cfg.Mark.ShowTabs`](../../macro/mark_prop/show_tabs) |
| `m_bCrLfSeparateMark` | bool | \[CRとLFを区別して表示\] | [`cfg.Mark.CrLfDifferent`](../../macro/mark_prop/cr_lf_different) |
| `m_bShowDbSpace` | bool | \[全角空白表示\] | [`cfg.Mark.ShowDBSpaces`](../../macro/mark_prop/show_db_spaces) |
| `m_bShowSpace` | bool | \[半角空白表示\] | [`cfg.Mark.ShowSpaces`](../../macro/mark_prop/show_spaces) |
| `m_bShowControl` | bool | \[制御文字を表示\] | [`cfg.Mark.ShowControlCharacters`](../../macro/mark_prop/show_control_characters) |

### \[スクロール\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_ptShowScrollBar` | POINT | \[水平スクロール バー\]、\[垂直スクロール バー\] | [`cfg.Scroll.HorizontalBar`](../../macro/scroll_prop/horizontal_bar)、[`cfg.Scroll.VerticalBar`](../../macro/scroll_prop/vertical_bar) |
| `m_byteMinimapAspectPercent` | BYTE | \[ミニマップ\] - \[縦横比\] | - |
| `m_byteScrollFlags` | BYTE | 垂直スクロール バーのマーカーとミニマップ | - |
| `m_bShowOneLineAbove` | bool | \[カーソル位置の上下1行を常に表示する\] | - |
| `m_byteMinimapZoomPercent` | BYTE | \[ミニマップ\] - \[ズーム\] | - |
| `m_bShowScrollOnlyActive` | bool | \[アクティブ ペインの中だけスクロール バーを表示\] | [`cfg.Scroll.ShowOnlyActive`](../../macro/scroll_prop/show_only_active) |
| `m_byteSmoothScrollSpeed` | BYTE | \[速度\] | [`cfg.Scroll.SmoothSpeed`](../../macro/scroll_prop/smooth_speed) |
| `m_bHorzGrid` | bool | \[水平グリッド\] | [`cfg.Scroll.HorizontalGrid`](../../macro/scroll_prop/horizontal_grid) |
| `m_bPageVScroll` | bool | \[1頁の垂直スクロールを常に有効\] | [`cfg.Scroll.VerticalPage`](../../macro/scroll_prop/vertical_page) |
| `m_bPageHScroll` | bool | \[1頁の水平スクロールを常に有効\] | [`cfg.Scroll.HorizontalPage`](../../macro/scroll_prop/horizontal_page) |
| `m_bHalfPageScroll` | bool | \[半ページ スクロール\] | [`cfg.Scroll.HalfPage`](../../macro/scroll_prop/half_page) |
| `m_bMoveCursorScroll` | bool | \[スクロールでカーソルも移動\] | [`cfg.Scroll.MoveCursorScroll`](../../macro/scroll_prop/move_cursor_scroll) |
| `m_bHorzLine` | bool | \[水平罫線\] | [`cfg.Scroll.HorizontalLine`](../../macro/scroll_prop/horizontal_line) |
| `m_bVertLine` | bool | \[垂直罫線\] | [`cfg.Scroll.VerticalLine`](../../macro/scroll_prop/vertical_line) |
| `m_byteScrollFlagsEx` | BYTE | \[2行スクロール\]とその他のオプション | [`cfg.Scroll.DoubleLineScroll`](../../macro/scroll_prop/double_line_scroll) |
| `m_bFastKeyRepeat` | bool | \[カーソル移動の高速化\] | [`cfg.Scroll.FastCursorMove`](../../macro/scroll_prop/fast_cursor_move) |
| `m_bSmoothScroll` | bool | \[スムーズ スクロール\] | [`cfg.Scroll.Smooth`](../../macro/scroll_prop/smooth) |

### \[ファイル\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nEncodingRead` | int | \[開く時のエンコード\] | [`cfg.File.Encoding`](../../macro/file_prop/encoding) |
| `m_bPreferUtf8` | bool | \[UTF-8を優先する\] | - |
| `m_nCheckFileChanged` | BYTE | \[外部で変更された時\] | [`cfg.File.CheckFileChanged`](../../macro/file_prop/check_file_changed) |
| `m_bCheckFileDeleted` | bool | \[ファイルが削除された時に警告\] | - |
| `m_bPromptInvalidChar` | bool | \[変換できない不正な文字で警告\] | [`cfg.File.PromptInvalid`](../../macro/file_prop/prompt_invalid) |
| `m_byteDetectSV` | BYTE | \[検出するCSV\] (1)、\[検出するCSV\] (2)、\[検出するCSV\] (3) | [`cfg.File.DetectCSV`](../../macro/file_prop/detect_csv)、[`cfg.File.DetectTSV`](../../macro/file_prop/detect_tsv)、[`cfg.File.DetectDSV`](../../macro/file_prop/detect_dsv) |
| `m_bNotepadDiary` | bool | \[メモ帳互換の日誌作成\] | [`cfg.File.NotepadDiary`](../../macro/file_prop/notepad_diary) |
| `m_bPromptNullFile` | bool | \[Null文字を含むファイルで警告\] | [`cfg.File.PromptNull`](../../macro/file_prop/prompt_null) |
| `m_bytePromptCrLf` | BYTE | \[改行コードが不統一ファイルで警告\] | [`cfg.File.PromptInconsistentReturns`](../../macro/file_prop/prompt_inconsistent_returns) |
| `m_bFullPath` | bool | \[ファイル名をフルパスで表示\] | [`cfg.File.ShowFullPath`](../../macro/file_prop/show_full_path) |
| `m_bDetectUnicode` | bool | \[Unicodeサイン(BOM)を検出\] | [`cfg.File.DetectUnicodeSignature`](../../macro/file_prop/detect_unicode_signature) |
| `m_bNoFullPathIfNotActive` | bool | \[非アクティブ時フルパスにしない\] | [`cfg.File.NoFullPathIfNotActive`](../../macro/file_prop/no_full_path_if_not_active) |
| `m_bDetectUTF8` | bool | \[UTF-8を自動検出\] | [`cfg.File.DetectUTF8`](../../macro/file_prop/detect_utf8) |
| `m_bDetectCharset` | bool | \[HTML/XMLのCharsetを検出\] | [`cfg.File.DetectCharset`](../../macro/file_prop/detect_charset) |
| `m_bDetectAll` | bool | \[すべて自動検出\] | [`cfg.File.DetectAll`](../../macro/file_prop/detect_all) |

### \[新規作成時の詳細\] ダイアログ ボックス

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nEncodingNew` | UINT | \[エンコード\] | [`cfg.FileNew.Encoding`](../../macro/file_new_prop/encoding) |
| `m_nCrLfNew` | BYTE | \[改行コード\] | [`cfg.FileNew.ReturnMethod`](../../macro/file_new_prop/return_method) |
| `m_bNewTemplate` | bool | \[テンプレートを使用\] | [`cfg.FileNew.UseTemplate`](../../macro/file_new_prop/use_template) |
| `m_bInitialFolder` | bool | \[初期フォルダーを設定\] | [`cfg.FileNew.SetInitialFolder`](../../macro/file_new_prop/set_initial_folder) |
| `m_bSignatureNew` | bool | \[Unicodeサイン(BOM)を付ける\] | [`cfg.FileNew.UnicodeSignature`](../../macro/file_new_prop/unicode_signature) |
| `m_szInitialFolder[MAX_PATH]` | WCHAR | \[初期フォルダー\] | [`cfg.FileNew.InitialFolder`](../../macro/file_new_prop/initial_folder) |
| `m_szTemplateFile[MAX_PATH]` | WCHAR | \[テンプレート ファイル\] | [`cfg.FileNew.TemplateFile`](../../macro/file_new_prop/template_file) |

### \[保存時の詳細\] ダイアログ ボックス

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nEncodingWrite` | int | \[エンコード\] | [`cfg.FileSave.Encoding`](../../macro/file_save_prop/encoding) |
| `m_nCrLfWrite` | BYTE | \[改行コード\] | [`cfg.FileSave.ReturnMethod`](../../macro/file_save_prop/return_method) |
| `m_bEnsureFinalNL` | bool | \[各ファイルの最後に改行コードが存在することを確認する\] | - |
| `m_bSaveAsNameEntity` | bool | \[名前による実体参照を使用する\] | [`cfg.FileSave.NamedEntity`](../../macro/file_save_prop/named_entity) |
| `m_byteUntitled` | BYTE | \[自動的に無題の文書に名前を付ける\] | [`cfg.FileSave.NameUntitled`](../../macro/file_save_prop/name_untitled) |
| `m_bPromptRename` | bool | \[名前を変更時、以前のファイルを削除で警告\] | [`cfg.FileSave.PromptRename`](../../macro/file_save_prop/prompt_rename) |
| `m_bSaveTabToSpace` | bool | \[保存時、タブをスペースに変換\] | [`cfg.FileSave.TabsAsSpaces`](../../macro/file_save_prop/tabs_as_spaces) |
| `m_bSaveInsertCR` | bool | \[保存時、改行コードを挿入\] | [`cfg.FileSave.InsertReturns`](../../macro/file_save_prop/insert_returns) |
| `m_bDeleteEmpty` | bool | \[保存時、空のファイルは削除\] | [`cfg.FileSave.DeleteEmpty`](../../macro/file_save_prop/delete_empty) |
| `m_bSaveNotModified` | bool | \[変更がなくても保存を有効\] | [`cfg.FileSave.AlwaysEnabled`](../../macro/file_save_prop/always_enabled) |
| `m_bSignatureWrite` | bool | \[Unicodeサイン(BOM)を付ける\] | [`cfg.FileSave.UnicodeSignature`](../../macro/file_save_prop/unicode_signature) |
| `m_byteDeleteSpaceEnd` | BYTE | \[行末の空白を削除\] | [`cfg.FileSave.DeleteSpacesAtEnd`](../../macro/file_save_prop/delete_spaces_at_end) |
| `m_bSaveAsEntity` | bool | \[Unicode文字をHTML/XMLの文字参照として保存\] | [`cfg.FileSave.NumericEntity`](../../macro/file_save_prop/numeric_entity) |
| `m_szDefExt[MAX_DEF_EXT]` | WCHAR | \[既定の拡張子\] | [`cfg.FileSave.DefaultExtension`](../../macro/file_save_prop/default_extension) |

### \[自動保存\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nAutoSaveTime` | UINT | \[分ごと\] | [`cfg.AutoSave.Interval`](../../macro/auto_save_prop/interval) |
| `m_bAutoSave` | bool | \[自動保存\] | [`cfg.AutoSave.Enabled`](../../macro/auto_save_prop/enabled) |
| `m_bAutoSaveFolder` | bool | \[自動保存フォルダーに保存\] | [`cfg.AutoSave.SaveToFolder`](../../macro/auto_save_prop/save_to_folder) |
| `m_bRenameAutoSave` | bool | \[同名のファイルが存在する場合はファイル名を変更する\] | [`cfg.AutoSave.RenameIfSameNameExists`](../../macro/auto_save_prop/rename_if_same_name_exists) |
| `m_szAutoSavePath[MAX_PATH]` | WCHAR | \[自動保存フォルダー\] | [`cfg.AutoSave.Folder`](../../macro/auto_save_prop/folder) |

### \[バックアップ\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_bUseRecycleBin` | bool | \[バックアップをごみ箱に保存\] | [`cfg.Backup.UseRecycleBin`](../../macro/backup_prop/use_recycle_bin) |
| `m_bBackupFolder` | bool | \[バックアップをバックアップ フォルダーに保存\] | [`cfg.Backup.SaveToFolder`](../../macro/backup_prop/save_to_folder) |
| `m_bFolderIfRecycleFailed` | bool | \[ごみ箱に保存できない場合、バックアップ フォルダーに保存\] | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../../macro/backup_prop/save_to_folder_if_recycle_failed) |
| `m_bRenameBackup` | BYTE | \[同名のファイルが存在する場合はファイル名を変更する\] | [`cfg.Backup.RenameIfSameNameExists`](../../macro/backup_prop/rename_if_same_name_exists) |
| `m_bBackupSame` | bool | \[バックアップを保存するファイルと同じフォルダーに保存\] | [`cfg.Backup.SaveToSameFolder`](../../macro/backup_prop/save_to_same_folder) |
| `m_szBackupPath[MAX_PATH]` | WCHAR | \[バックアップ フォルダー\] | [`cfg.Backup.Folder`](../../macro/backup_prop/folder) |

### \[スペル チェック\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_bSpellQuote` | bool | \[引用マークで始まる行\] | [`cfg.Spell.Quote`](../../macro/spell_prop/quote) |
| `m_bSpellSingleQuotes` | bool | \[1重引用符で囲まれた文字列\] | [`cfg.Spell.SingleQuotes`](../../macro/spell_prop/singlequotes) |
| `m_bSpellDoubleQuotes` | bool | \[2重引用符で囲まれた文字列\] | [`cfg.Spell.DoubleQuotes`](../../macro/spell_prop/doublequotes) |
| `m_bSpellComment` | bool | \[コメント\] | [`cfg.Spell.Comment`](../../macro/spell_prop/comment) |
| `m_bSpellScript` | bool | \[スクリプト\] | [`cfg.Spell.Script`](../../macro/spell_prop/script) |
| `m_bSpellInTag` | bool | \[タグ\] | [`cfg.Spell.InTag`](../../macro/spell_prop/intag) |
| `m_bSpellHilite` | bool | \[強調文字列\] | [`cfg.Spell.Highlight`](../../macro/spell_prop/highlight) |
| `m_bSpellHyperlink` | bool | \[ハイパーリンク\] | [`cfg.Spell.Hyperlink`](../../macro/spell_prop/hyperlink) |
| `m_bSpellRest` | bool | \[上記以外\] | [`cfg.Spell.Rest`](../../macro/spell_prop/rest) |
| `m_bSpell` | bool | \[スペル チェックを行う\] | [`cfg.Spell.Enabled`](../../macro/spell_prop/enabled) |
| `m_bSpellCamelCase` | bool | \[キャメル ケースに対応\] | [`cfg.Spell.CamelCase`](../../macro/spell_prop/camelcase) |

### \[印刷\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_nPrinterMarginTop` | int | 用紙の上余白 | - |
| `m_nPrinterMarginBottom` | int | 用紙の下余白 | - |
| `m_nPrinterMarginLeft` | int | 用紙の左余白 | - |
| `m_nLineSpacePrint` | char | \[行間隔\] | [`cfg.Print.LineSpace`](../../macro/print_prop/line_space) |
| `m_bWrapPagePrint` | bool | \[印刷時ページの右端で折り返す\] | [`cfg.Print.WrapPage`](../../macro/print_prop/wrap_page) |
| `m_nPrinterMarginRight` | int | 用紙の右余白 | - |
| `m_bEnableHeader` | bool | ヘッダーを印刷するかどうか | - |
| `m_bEnableFooter` | bool | フッターを印刷するかどうか | - |
| `m_bPrintLineNum` | bool | \[行番号を印刷\] | [`cfg.Print.ShowLineNumbers`](../../macro/print_prop/show_line_numbers) |
| `m_bIgnoreColorPrint` | bool | \[色と下線を無効にする\] | [`cfg.Print.IgnoreColor`](../../macro/print_prop/ignore_color) |
| `m_bPrintSeparatingLines` | bool | \[区切り線を引く\] | [`cfg.Print.DrawSeparatingLines`](../../macro/print_prop/draw_separating_lines) |
| `m_szHeader[MAX_HEADER]` | WCHAR | \[ヘッダー\] | [`cfg.Print.Header`](../../macro/print_prop/header) |
| `m_szFooter[MAX_FOOTER]` | WCHAR | \[フッター\] | [`cfg.Print.Footer`](../../macro/print_prop/footer) |

### \[言語サーバー\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_byteLsp` | BYTE | \[言語サーバー プロトコルを有効にする\]、\[文書タイプ\]、\[ポイントした時、ツール チップを表示する\]、\[入力候補一覧を表示する\] | [`cfg.LanguageServer.Enabled`](../../macro/language_server_prop/enabled)、[`cfg.LanguageServer.Type`](../../macro/language_server_prop/type)、[`cfg.LanguageServer.ShowTooltip`](../../macro/language_server_prop/show_tooltip)、[`cfg.LanguageServer.ShowCompletionList`](../../macro/language_server_prop/show_completion_list) |

### \[構文チェック\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_byteValidator` | BYTE | ページのすべての設定 | - |

### \[文字チェック\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_byteCharCheck` | BYTE | ページのすべてのチェック ボックス | [`cfg.FileSave.PromptUnicode`](../../macro/file_save_prop/prompt_unicode) |

### \[AI支援\] ページ

| メンバー | 型 | 設定 | マクロのプロパティ |
| --- | --- | --- | --- |
| `m_byteAiAssistOutput` | BYTE | \[出力の長さ\] | - |
| `m_byteAiAssistInput` | BYTE | \[入力の長さ\] | - |
| `m_byteAiAssistConfPercent` | BYTE | \[信頼度\] | - |
| `m_byteAiAssistFlags` | BYTE | \[AIによる執筆支援を有効にする\]とその他のオプション | - |

## 値

定数の名前は、`plugin.h` で定義されています。定数がない場合は、数値を使用してください。

| メンバー | 値 |
| --- | --- |
| `m_nWrapMode` | `WRAP_NONE`、`WRAP_BY_CHAR`、`WRAP_BY_WINDOW`、`WRAP_BY_PAPER` |
| `m_byteShowLineNum` | `LINE_NUM_SHOW` と `LINE_NUM_ZERO_BASE` の組み合わせ |
| `m_ptShowScrollBar` | `x` は水平スクロール バー、`y` は垂直スクロール バーです。0: 表示しない、1: 必要な場合だけ表示する、2: 常に表示する |
| `m_nEncodingRead`、`m_nEncodingNew`、`m_nEncodingWrite` | エンコード。[エンコード定数](../const/encoding)を参照してください。 |
| `m_nCrLfNew` | 0: CR+LF、1: CR のみ、2: LF のみ |
| `m_nCrLfWrite` | 0: 変更しない、1: CR+LF、2: CR のみ、3: LF のみ |
| `m_nCheckFileChanged` | `CHECK_FILE_CHANGED_NONE`、`CHECK_FILE_CHANGED_PROMPT`、`CHECK_FILE_CHANGED_AUTO`、`CHECK_FILE_CHANGED_EXCLUSIVE` |
| `m_bytePromptCrLf` | `PROMPT_CRLF_NONE`、`PROMPT_CRLF_PROMPT`、`PROMPT_CRLF_NO_BINARY` |
| `m_byteDetectSV` | \[CSVフォーマット\] の一覧の最初の 8 つのフォーマットに、1 ビットずつ対応します。既定の一覧では、1 は CSV、2 は TSV、4 はユーザー定義区切りです |
| `m_nMaxFindHilite` | \[検索色\] の数から 1 を引いた値です。-1 は、検索色を使用しないことを意味します |
| `m_byteUntitled` | `UNTITLED_NAME` と `UNTITLED_NO_SEQ_NUM` の組み合わせ |
| `m_byteDeleteSpaceEnd` | `DELETE_SPACE_END_NO`、`DELETE_SPACE_END_YES`、`DELETE_SPACE_END_EXCEPT_CURSOR` |
| `m_bRenameBackup` | `RENAME_BACKUP_ENABLED`、`RENAME_BACKUP_DATETIME`、`BACKUP_ATTR_HIDDEN`、`BACKUP_ATTR_READONLY` の組み合わせ |
| `m_byteDefHighlight` | `DEF_HIGHLIGHT_NONE`: ユーザー定義の文字列のみ、`DEF_HIGHLIGHT_ONLY`: 既定のキーワードのみ、`DEF_HIGHLIGHT_ADD`: 両方 |
| `m_nSpecialSyntax` | `SPECIAL_SYNTAX_NONE`、`SPECIAL_SYNTAX_HTML`、`SPECIAL_SYNTAX_HTML_EMBEDDED`、`SPECIAL_SYNTAX_MARKDOWN` |
| `m_bQuoteType` | `QUOTE_SINGLE`、`QUOTE_DOUBLE`、`QUOTE_CONTINUE` の組み合わせ |
| `m_wParenPairBits` | ページの一覧にある括弧の組ごとに 1 ビットを使用します。最下位のビットが最初の組です。 |
| `m_bRegexIndent` | `REGEX_INDENT_NONE`、`REGEX_INDENT_ALLOW_ALL`、`REGEX_INDENT_NL_ONLY` |
| `m_abUrlChar` | ASCII 文字ごとに 1 つの値。0: リンクに含めない、1: リンクに含める、2: リンクに含めるが、末尾には含めない |
| `m_byteScrollFlags` | `SCROLL_FLAG_MARKS`、`SCROLL_FLAG_SHOW_MODIFIED`、`SCROLL_FLAG_SHOW_BOOKMARKS`、`SCROLL_FLAG_SHOW_FIND`、`SCROLL_FLAG_SHOW_CARET`、`SCROLL_FLAG_MINIMAP`、`SCROLL_FLAG_SHOW_ENTIRE`、`SCROLL_FLAG_SHOW_ARROWS` の組み合わせ |
| `m_byteScrollFlagsEx` | `SCROLL_FLAG_EX_SCROLL_2_LINES`、`SCROLL_FLAG_EX_3D_LOOK`、`SCROLL_FLAG_EX_MINIMAP_HOVER` の組み合わせ |
| `m_nPrinterMarginTop` と、ほかの 3 つの余白 | 1/1000 インチ単位 |
| `m_alfScreen`、`m_alfPrint` | 文字セットごとに 1 つのフォント。インデックスは、`CHARSET_DEFAULT` や `CHARSET_JAPANESE` などの定数です。 |
| `m_byteLsp` | `LSP_ENABLED`、`LSP_SHOW_TOOLTIP`、`LSP_SHOW_COMPLETION_LIST` と、`LSP_TYPE_PYTHON` などの定数 1 つの組み合わせ |
| `m_byteValidator` | `VALIDATOR_ENABLED` と、`VALIDATOR_TYPE_JSON` などの定数 1 つと、`VALIDATOR_SHOW_NONE`、`VALIDATOR_SHOW_OPENED`、`VALIDATOR_SHOW_ON_ERRORS` のいずれか 1 つの組み合わせ |
| `m_byteCharCheck` | `CC_INVALID`、`CC_CHECK_SAVING`、`CC_INVISIBLE`、`CC_CONTROL`、`CC_SURROGATE`、`CC_USER_DEFINED`、`CC_ACCEPT_USER_DEFINED` の組み合わせ |
| `m_byteAiAssistFlags` | `AI_ASSIST_FLAG_ENABLED`、`AI_ASSIST_FLAG_ONLY_FORCED`、`AI_ASSIST_FLAG_DONT_SHOW_AFTER`、`AI_ASSIST_FLAG_SHOW_CONFIDENT`、`AI_ASSIST_SET_TEMPERATURE` の組み合わせ |
| `m_byteAiAssistConfPercent`、`m_byteAiAssistInput`、`m_byteAiAssistOutput` | 0 は既定値を表します。既定値は、順に 70、3、5 です。 |

## 関連項目

- [EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)
- [構成のすべての設定](../../macro/config/settings_list)
- [Editor\_GetConfigW](../macro/editor_getconfigw)
- [Editor\_EnumConfig](../macro/editor_enumconfig)
