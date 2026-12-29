# CCustomizeInfo 類別

包含[組態](../../howto/customize/config_select)的屬性。此類別在 `plugin.h` 中定義。 {{win}}

沒有任何訊息會直接使用此結構。外掛程式會使用[框架](../framework/index)的 `GetProfileBinary` 讀取此結構，並使用 `WriteProfileBinary` 寫入，然後呼叫 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)。如需範例，請參閱[EmEditor 的設定 (教學)](../tutorial/editor_settings)。

```cpp
CCustomizeInfo cust;   // 建構函式會將所有成員設為 0
GetProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD );
```

第二個參數是組態的名稱，例如 `L"Text"`。

## 無法以這種方式讀取的成員

`SIZE_OF_CUSTOMIZE_INFO_OLD` 包含到 `m_szMultiCommentEnd` 為止的所有成員。EmEditor 會將下列成員儲存在其他位置，因此 `GetProfileBinary` 不會傳回這些成員，它們會保持空白：

- `m_szRegexIgnoreIndent`、`m_szRegexIndentBegin`、`m_szRegexIndentEnd`、`m_szRegexIndentStatement`
- `m_szNewLineComment1`、`m_szNewLineComment2`
- `m_szInitialFolder`、`m_szTemplateFile`

如果需要這些成員，請使用下列表格中的巨集屬性。

## 成員

每個表格的標題都是[組態屬性](../../dlg/properties/index)中的頁面名稱。最後一欄是巨集的 `Config` 物件的屬性，該屬性的頁面會說明此設定。未列在表格中的成員是舊的成員或保留的成員，請勿變更。

### 「一般」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nWrapMode` | BYTE | **自動換行** | [`cfg.General.WrapMode`](../../macro/general_prop/wrap_mode) |
| `m_nMarginNormal` | int | **標準行邊界** | [`cfg.General.MarginNormal`](../../macro/general_prop/margin_normal) |
| `m_nMarginQuote` | int | **引用行邊界** | [`cfg.General.MarginQuote`](../../macro/general_prop/margin_quote) |
| `m_bPasteAnsi` | bool | **一律以系統預設編碼貼上** | [`cfg.General.PasteAnsi`](../../macro/general_prop/paste_ansi) |
| `m_bNoSpaceEdge` | bool | **視窗左邊緣不顯示空白** | [`cfg.General.NoSpaceEdge`](../../macro/general_prop/no_space_edge) |
| `m_bVirtualSpace` | bool | **啟用虛擬空格** | [`cfg.General.VirtualSpace`](../../macro/general_prop/virtual_space) |
| `m_byteShowLineNum` | BYTE | **顯示行號**、**顯示從 0 開始的行/欄號** | [`cfg.General.ShowLineNumbers`](../../macro/general_prop/show_line_numbers)、[`cfg.General.LineNumbersZeroBase`](../../macro/general_prop/line_numbers_zero_base) |
| `m_bShowLogicalLine` | BYTE | **行和欄顯示為** | [`cfg.General.LineColumnMode`](../../macro/general_prop/line_column_mode) |
| `m_bShowRuler` | bool | **顯示尺規** | [`cfg.General.ShowRuler`](../../macro/general_prop/show_ruler) |
| `m_bControlIME` | bool | **執行輸入法編輯程式** | [`cfg.General.OpenIME`](../../macro/general_prop/open_ime) |
| `m_bAllowCtrlChars` | bool | **允許插入控制字元** | [`cfg.General.AllowControlCharacter`](../../macro/general_prop/allow_control_character) |
| `m_bShowPage` | bool | **顯示頁碼** | [`cfg.General.ShowPage`](../../macro/general_prop/show_page) |
| `m_bNoChangeCrLf` | bool | **在剪貼簿上保留換行字元(CR/LF)** | [`cfg.General.PreserveReturnsClipboard`](../../macro/general_prop/preserve_returns_clipboard) |
| `m_szPrefix[MAX_PREFIX_LENGTH]` | WCHAR | **引用字元** | [`cfg.General.QuoteCharacter`](../../macro/general_prop/quote_character) |

### 「醒目提示 (1)」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_byteDefHighlight` | BYTE | 要醒目提示的關鍵字種類 | - |
| `m_bHilite` | bool | **啟用關鍵字醒目提示** | [`cfg.Highlight.Enabled`](../../macro/highlight_prop/enabled) |
| `m_chTagLeft` | WCHAR | **起始標籤** | [`cfg.Highlight.TagBegin`](../../macro/highlight_prop/tag_begin) |
| `m_chTagRight` | WCHAR | **結束標籤** | [`cfg.Highlight.TagEnd`](../../macro/highlight_prop/tag_end) |

### 「醒目提示 (2)」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_wParenPairBits` | WORD | **括弧對** | - |
| `m_bAutoCompleteParen` | bool | **自動完成括弧/引號** | [`cfg.Highlight.AutoCompleteBrackets`](../../macro/highlight_prop/auto_complete_brackets) |
| `m_nSpecialSyntax` | BYTE | **特殊語法** | [`cfg.Highlight.SpecialSyntax`](../../macro/highlight_prop/special_syntax) |
| `m_chEscape` | WCHAR | **引號內的字串** - **逸出字元** | [`cfg.Highlight.EscapeCharacter`](../../macro/highlight_prop/escape_character) |
| `m_bHighlightMatchingTag` | bool | **醒目提示配對標籤** | [`cfg.Highlight.HighlightMatchingTag`](../../macro/highlight_prop/highlight_matching_tag) |
| `m_bHiliteCorresParen` | bool | **醒目提示配對括弧** | [`cfg.Highlight.HighlightMatchingBrackets`](../../macro/highlight_prop/highlight_matching_brackets) |
| `m_bQuoteType` | BYTE | **引號內的字串** - **單引號**、**引號內的字串** - **雙引號**、**引號內的字串** - **延續到下一行** | [`cfg.Highlight.QuoteSingle`](../../macro/highlight_prop/quote_single)、[`cfg.Highlight.QuoteDouble`](../../macro/highlight_prop/quote_double)、[`cfg.Highlight.QuoteContinue`](../../macro/highlight_prop/quote_continue) |
| `m_szScriptBegin[MAX_SCRIPT_BEGIN]` | WCHAR | **指令碼** - **開始** | [`cfg.Highlight.ScriptBegin`](../../macro/highlight_prop/script_begin) |
| `m_szScriptEnd[MAX_SCRIPT_END]` | WCHAR | **指令碼** - **結束** | [`cfg.Highlight.ScriptEnd`](../../macro/highlight_prop/script_end) |
| `m_szMultiCommentBegin[MAX_MULTI_COMMENT_BEGIN]` | WCHAR | **註解** - **開始** | [`cfg.Highlight.CommentBegin`](../../macro/highlight_prop/comment_begin) |
| `m_szMultiCommentEnd[MAX_MULTI_COMMENT_END]` | WCHAR | **註解** - **結束** | [`cfg.Highlight.CommentEnd`](../../macro/highlight_prop/comment_end) |
| `m_szNewLineComment1[MAX_NEW_LINE_COMMENT]` | WCHAR | **註解** - **行註解** (1) | [`cfg.Highlight.LineComment1`](../../macro/highlight_prop/line_comment1) |
| `m_szNewLineComment2[MAX_NEW_LINE_COMMENT]` | WCHAR | **註解** - **行註解** (2) | [`cfg.Highlight.LineComment2`](../../macro/highlight_prop/line_comment2) |

### 「顯示」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nLineSpace` | char | **行距** | [`cfg.Display.LineSpace`](../../macro/display_prop/line_space) |
| `m_nCharSpace` | char | **字元間距** | [`cfg.Display.CharacterSpace`](../../macro/display_prop/character_space) |
| `m_nMaxFindHilite` | int | **搜尋顏色** | [`cfg.Display.SearchColors`](../../macro/display_prop/search_colors) |
| `m_szPrefixList[MAX_PREFIX_LIST]` | WCHAR | **引用標記** | [`cfg.Display.QuoteMarks`](../../macro/display_prop/quote_marks) |

### 「自訂字型」對話方塊

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_alfScreen[MAX_CHARSET]` | LOGFONTW | 顯示字型 | - |
| `m_alfPrint[MAX_CHARSET]` | LOGFONTW | 列印字型 | - |
| `m_bFixedPitchFont` | bool | **僅顯示等寬字型** | - |
| `m_bUsePrinterFont` | bool | **在下面的清單中包含預設印表機字型** | [`cfg.Font.UsePrinterFont`](../../macro/font_prop/use_printer_font) |
| `m_bSameFontPrint` | bool | **採用顯示字型作為印表機字型** | [`cfg.Font.SameFontPrint`](../../macro/font_prop/same_font_print) |

### 「連結」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nAS` | UINT | **主動字串** - **HTML 字元參考**和其他選項 | [`cfg.Highlight.HighlightCharRef`](../../macro/highlight_prop/highlight_char_ref) |
| `m_bRememberVisitedLinks` | bool | **標記已瀏覽連結** | - |
| `m_abUrlChar[128]` | BYTE | **識別這些字元**、**結尾處不允許的字元** | [`cfg.Link.URLCharacters`](../../macro/link_prop/url_characters)、[`cfg.Link.URLCharactersNotEnd`](../../macro/link_prop/url_characters_not_end) |
| `m_bLinkDblclick` | bool | **僅允許按兩下** | [`cfg.Link.DoubleClickOnly`](../../macro/link_prop/double_click_only) |
| `m_bDBCharUrl` | bool | **URI 和電子郵件地址可包含全形 Unicode 字元** | [`cfg.Link.DBCharURL`](../../macro/link_prop/dbc_har_url) |
| `m_bKanaUrl` | bool | **URI 和電子郵件地址可包含半形 Unicode 字元** | [`cfg.Link.KanaURL`](../../macro/link_prop/kana_url) |

### 「Tab/縮排」對話方塊

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nTabSpace` | int | **Tab 間距** | [`cfg.Indent.TabColumns`](../../macro/indent_prop/tab_columns) |
| `m_bInsertSpacesTab` | bool | **以空格取代 Tab** | [`cfg.Indent.InsertSpaces`](../../macro/indent_prop/insert_spaces) |
| `m_chIndentBegin` | WCHAR | **開始縮排** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_chIndentEnd` | WCHAR | **結束縮排** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_chEndOfStatement` | WCHAR | **語句結尾** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |
| `m_nIndentSpace` | int | **縮排間距** | [`cfg.Indent.IndentColumns`](../../macro/indent_prop/indent_columns) |
| `m_bRegexIndent` | BYTE | **使用規則運算式** | [`cfg.Indent.RegExp`](../../macro/indent_prop/reg_exp) |
| `m_bAutoIndent` | bool | **啟用自動縮排** | [`cfg.Indent.AutoIndent`](../../macro/indent_prop/auto_indent) |
| `m_bWrapIndent` | BYTE | **換行縮排** | [`cfg.Indent.WrapIndent`](../../macro/indent_prop/wrap_indent) |
| `m_szRegexIgnoreIndent[MAX_REGEX_INDENT]` | WCHAR | **忽略規則運算式後的內容** | [`cfg.Indent.IgnoreAfter`](../../macro/indent_prop/ignore_after) |
| `m_szRegexIndentBegin[MAX_REGEX_INDENT]` | WCHAR | **開始縮排** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_szRegexIndentEnd[MAX_REGEX_INDENT]` | WCHAR | **結束縮排** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_szRegexIndentStatement[MAX_REGEX_INDENT]` | WCHAR | **語句結尾** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |

### 「換行」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_bWordWrap` | bool | **自動換行** | [`cfg.Wrap.WordWrap`](../../macro/wrap_prop/word_wrap) |
| `m_bKinsokuWrap` | bool | **換行時遵守以下字元限制** | [`cfg.Wrap.Kinsoku`](../../macro/wrap_prop/kinsoku) |
| `m_bWordWrapMark` | bool | **允許符號後自動換行** | [`cfg.Wrap.WordWrapAfterMarks`](../../macro/wrap_prop/word_wrap_after_marks) |
| `m_szKinsokuBegin[MAX_KINSOKU_BEGIN]` | WCHAR | **行首處不允許** | [`cfg.Wrap.KinsokuBegin`](../../macro/wrap_prop/kinsoku_begin) |
| `m_szKinsokuEnd[MAX_KINSOKU_END]` | WCHAR | **行尾處不允許** | [`cfg.Wrap.KinsokuEnd`](../../macro/wrap_prop/kinsoku_end) |

### 「不換行」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_bFaceWrap` | bool | **啟用不自動換行單字** | [`cfg.NoWrap.Enabled`](../../macro/no_wrap_prop/enabled) |

### 「段落標記」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_bShowUserDefinedGuides` | bool | **顯示使用者定義的輔助線** | [`cfg.Mark.ShowUserDefinedGuides`](../../macro/mark_prop/show_user_defined_guides) |
| `m_bTrackChanges` | bool | **醒目提示已變更/已儲存的行** | - |
| `m_bShowIndentGuides` | bool | **顯示縮排輔助線** | [`cfg.Mark.ShowIndentGuides`](../../macro/mark_prop/show_indent_guides) |
| `m_bShowEOF` | bool | **顯示檔案末尾** | [`cfg.Mark.ShowEOF`](../../macro/mark_prop/show_eof) |
| `m_bShowCR` | bool | **顯示換行字元** | [`cfg.Mark.ShowReturns`](../../macro/mark_prop/show_returns) |
| `m_bShowTab` | bool | **顯示定位點** | [`cfg.Mark.ShowTabs`](../../macro/mark_prop/show_tabs) |
| `m_bCrLfSeparateMark` | bool | **以不同標記顯示 CR 和 LF** | [`cfg.Mark.CrLfDifferent`](../../macro/mark_prop/cr_lf_different) |
| `m_bShowDbSpace` | bool | **顯示全形空格** | [`cfg.Mark.ShowDBSpaces`](../../macro/mark_prop/show_db_spaces) |
| `m_bShowSpace` | bool | **顯示空格** | [`cfg.Mark.ShowSpaces`](../../macro/mark_prop/show_spaces) |
| `m_bShowControl` | bool | **顯示控制字元** | [`cfg.Mark.ShowControlCharacters`](../../macro/mark_prop/show_control_characters) |

### 「捲動」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_ptShowScrollBar` | POINT | **水平捲軸**、**垂直捲軸** | [`cfg.Scroll.HorizontalBar`](../../macro/scroll_prop/horizontal_bar)、[`cfg.Scroll.VerticalBar`](../../macro/scroll_prop/vertical_bar) |
| `m_byteMinimapAspectPercent` | BYTE | **迷你地圖** - **縱橫比** | - |
| `m_byteScrollFlags` | BYTE | 垂直捲軸上的標記和迷你地圖 | - |
| `m_bShowOneLineAbove` | bool | **總是顯示游標上/下1行** | - |
| `m_byteMinimapZoomPercent` | BYTE | **迷你地圖** - **縮放** | - |
| `m_bShowScrollOnlyActive` | bool | **只在現用窗格中顯示捲軸** | [`cfg.Scroll.ShowOnlyActive`](../../macro/scroll_prop/show_only_active) |
| `m_byteSmoothScrollSpeed` | BYTE | **速度** | [`cfg.Scroll.SmoothSpeed`](../../macro/scroll_prop/smooth_speed) |
| `m_bHorzGrid` | bool | **水平格線** | [`cfg.Scroll.HorizontalGrid`](../../macro/scroll_prop/horizontal_grid) |
| `m_bPageVScroll` | bool | **總是允許1頁垂直捲動** | [`cfg.Scroll.VerticalPage`](../../macro/scroll_prop/vertical_page) |
| `m_bPageHScroll` | bool | **總是允許1頁水平捲動** | [`cfg.Scroll.HorizontalPage`](../../macro/scroll_prop/horizontal_page) |
| `m_bHalfPageScroll` | bool | **捲動半頁** | [`cfg.Scroll.HalfPage`](../../macro/scroll_prop/half_page) |
| `m_bMoveCursorScroll` | bool | **透過捲動來移動游標** | [`cfg.Scroll.MoveCursorScroll`](../../macro/scroll_prop/move_cursor_scroll) |
| `m_bHorzLine` | bool | **水平線** | [`cfg.Scroll.HorizontalLine`](../../macro/scroll_prop/horizontal_line) |
| `m_bVertLine` | bool | **垂直線** | [`cfg.Scroll.VerticalLine`](../../macro/scroll_prop/vertical_line) |
| `m_byteScrollFlagsEx` | BYTE | **每次捲動兩行**和其他選項 | [`cfg.Scroll.DoubleLineScroll`](../../macro/scroll_prop/double_line_scroll) |
| `m_bFastKeyRepeat` | bool | **加快移動游標** | [`cfg.Scroll.FastCursorMove`](../../macro/scroll_prop/fast_cursor_move) |
| `m_bSmoothScroll` | bool | **平滑捲動** | [`cfg.Scroll.Smooth`](../../macro/scroll_prop/smooth) |

### 「檔案」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nEncodingRead` | int | **檔案開啟時的編碼** | [`cfg.File.Encoding`](../../macro/file_prop/encoding) |
| `m_bPreferUtf8` | bool | **優先選擇 UTF-8** | - |
| `m_nCheckFileChanged` | BYTE | **被其他程式變更時** | [`cfg.File.CheckFileChanged`](../../macro/file_prop/check_file_changed) |
| `m_bCheckFileDeleted` | bool | **檔案刪除時提示** | - |
| `m_bPromptInvalidChar` | bool | **發現無效字元時進行提示** | [`cfg.File.PromptInvalid`](../../macro/file_prop/prompt_invalid) |
| `m_byteDetectSV` | BYTE | **要偵測的 CSV 檔案** (1)、**要偵測的 CSV 檔案** (2)、**要偵測的 CSV 檔案** (3) | [`cfg.File.DetectCSV`](../../macro/file_prop/detect_csv)、[`cfg.File.DetectTSV`](../../macro/file_prop/detect_tsv)、[`cfg.File.DetectDSV`](../../macro/file_prop/detect_dsv) |
| `m_bNotepadDiary` | bool | **建立與記事本相容的日誌檔案** | [`cfg.File.NotepadDiary`](../../macro/file_prop/notepad_diary) |
| `m_bPromptNullFile` | bool | **發現空值字元時進行提示** | [`cfg.File.PromptNull`](../../macro/file_prop/prompt_null) |
| `m_bytePromptCrLf` | BYTE | **換行字元不一致時進行提示** | [`cfg.File.PromptInconsistentReturns`](../../macro/file_prop/prompt_inconsistent_returns) |
| `m_bFullPath` | bool | **顯示含完整路徑的檔名** | [`cfg.File.ShowFullPath`](../../macro/file_prop/show_full_path) |
| `m_bDetectUnicode` | bool | **偵測 Unicode 簽名(BOM)** | [`cfg.File.DetectUnicodeSignature`](../../macro/file_prop/detect_unicode_signature) |
| `m_bNoFullPathIfNotActive` | bool | **非作用中檔案不顯示完整路徑** | [`cfg.File.NoFullPathIfNotActive`](../../macro/file_prop/no_full_path_if_not_active) |
| `m_bDetectUTF8` | bool | **偵測 UTF-8** | [`cfg.File.DetectUTF8`](../../macro/file_prop/detect_utf8) |
| `m_bDetectCharset` | bool | **偵測 HTML/XML 字元集** | [`cfg.File.DetectCharset`](../../macro/file_prop/detect_charset) |
| `m_bDetectAll` | bool | **偵測全部** | [`cfg.File.DetectAll`](../../macro/file_prop/detect_all) |

### 「新增檔案詳細資料」對話方塊

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nEncodingNew` | UINT | **編碼** | [`cfg.FileNew.Encoding`](../../macro/file_new_prop/encoding) |
| `m_nCrLfNew` | BYTE | **換行字元** | [`cfg.FileNew.ReturnMethod`](../../macro/file_new_prop/return_method) |
| `m_bNewTemplate` | bool | **使用範本** | [`cfg.FileNew.UseTemplate`](../../macro/file_new_prop/use_template) |
| `m_bInitialFolder` | bool | **設定初始資料夾** | [`cfg.FileNew.SetInitialFolder`](../../macro/file_new_prop/set_initial_folder) |
| `m_bSignatureNew` | bool | **加上 Unicode 簽名(BOM)** | [`cfg.FileNew.UnicodeSignature`](../../macro/file_new_prop/unicode_signature) |
| `m_szInitialFolder[MAX_PATH]` | WCHAR | **初始資料夾** | [`cfg.FileNew.InitialFolder`](../../macro/file_new_prop/initial_folder) |
| `m_szTemplateFile[MAX_PATH]` | WCHAR | **範本檔案** | [`cfg.FileNew.TemplateFile`](../../macro/file_new_prop/template_file) |

### 「儲存詳細資料」對話方塊

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nEncodingWrite` | int | **編碼** | [`cfg.FileSave.Encoding`](../../macro/file_save_prop/encoding) |
| `m_nCrLfWrite` | BYTE | **換行字元** | [`cfg.FileSave.ReturnMethod`](../../macro/file_save_prop/return_method) |
| `m_bEnsureFinalNL` | bool | **確保每個檔案末尾都有換行字元** | - |
| `m_bSaveAsNameEntity` | bool | **使用具名實體參照** | [`cfg.FileSave.NamedEntity`](../../macro/file_save_prop/named_entity) |
| `m_byteUntitled` | BYTE | **自動命名未命名的文件** | [`cfg.FileSave.NameUntitled`](../../macro/file_save_prop/name_untitled) |
| `m_bPromptRename` | bool | **更名時在刪除舊檔前提示** | [`cfg.FileSave.PromptRename`](../../macro/file_save_prop/prompt_rename) |
| `m_bSaveTabToSpace` | bool | **將 Tab 儲存為空格** | [`cfg.FileSave.TabsAsSpaces`](../../macro/file_save_prop/tabs_as_spaces) |
| `m_bSaveInsertCR` | bool | **儲存時插入換行字元** | [`cfg.FileSave.InsertReturns`](../../macro/file_save_prop/insert_returns) |
| `m_bDeleteEmpty` | bool | **儲存時刪除空檔案** | [`cfg.FileSave.DeleteEmpty`](../../macro/file_save_prop/delete_empty) |
| `m_bSaveNotModified` | bool | **總是允許儲存** | [`cfg.FileSave.AlwaysEnabled`](../../macro/file_save_prop/always_enabled) |
| `m_bSignatureWrite` | bool | **加上 Unicode 簽名(BOM)** | [`cfg.FileSave.UnicodeSignature`](../../macro/file_save_prop/unicode_signature) |
| `m_byteDeleteSpaceEnd` | BYTE | **刪除行尾空格** | [`cfg.FileSave.DeleteSpacesAtEnd`](../../macro/file_save_prop/delete_spaces_at_end) |
| `m_bSaveAsEntity` | bool | **將 Unicode 儲存為 HTML/XML 字元參照** | [`cfg.FileSave.NumericEntity`](../../macro/file_save_prop/numeric_entity) |
| `m_szDefExt[MAX_DEF_EXT]` | WCHAR | **預設副檔名** | [`cfg.FileSave.DefaultExtension`](../../macro/file_save_prop/default_extension) |

### 「自動儲存」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nAutoSaveTime` | UINT | **分鐘** | [`cfg.AutoSave.Interval`](../../macro/auto_save_prop/interval) |
| `m_bAutoSave` | bool | **自動儲存** | [`cfg.AutoSave.Enabled`](../../macro/auto_save_prop/enabled) |
| `m_bAutoSaveFolder` | bool | **儲存到自動儲存資料夾** | [`cfg.AutoSave.SaveToFolder`](../../macro/auto_save_prop/save_to_folder) |
| `m_bRenameAutoSave` | bool | **如果相同檔名存在時，重新命名檔案** | [`cfg.AutoSave.RenameIfSameNameExists`](../../macro/auto_save_prop/rename_if_same_name_exists) |
| `m_szAutoSavePath[MAX_PATH]` | WCHAR | **自動儲存資料夾** | [`cfg.AutoSave.Folder`](../../macro/auto_save_prop/folder) |

### 「備份」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_bUseRecycleBin` | bool | **儲存備份到資源回收筒** | [`cfg.Backup.UseRecycleBin`](../../macro/backup_prop/use_recycle_bin) |
| `m_bBackupFolder` | bool | **儲存到備份資料夾** | [`cfg.Backup.SaveToFolder`](../../macro/backup_prop/save_to_folder) |
| `m_bFolderIfRecycleFailed` | bool | **資源回收筒無法使用時儲存到備份資料夾** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../../macro/backup_prop/save_to_folder_if_recycle_failed) |
| `m_bRenameBackup` | BYTE | **如果相同檔名存在時，重新命名檔案** | [`cfg.Backup.RenameIfSameNameExists`](../../macro/backup_prop/rename_if_same_name_exists) |
| `m_bBackupSame` | bool | **儲存備份檔案到相同的資料夾** | [`cfg.Backup.SaveToSameFolder`](../../macro/backup_prop/save_to_same_folder) |
| `m_szBackupPath[MAX_PATH]` | WCHAR | **備份資料夾** | [`cfg.Backup.Folder`](../../macro/backup_prop/folder) |

### 「拼字檢查」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_bSpellQuote` | bool | **引用行** | [`cfg.Spell.Quote`](../../macro/spell_prop/quote) |
| `m_bSpellSingleQuotes` | bool | **單引號中的字串** | [`cfg.Spell.SingleQuotes`](../../macro/spell_prop/singlequotes) |
| `m_bSpellDoubleQuotes` | bool | **雙引號中的字串** | [`cfg.Spell.DoubleQuotes`](../../macro/spell_prop/doublequotes) |
| `m_bSpellComment` | bool | **註解** | [`cfg.Spell.Comment`](../../macro/spell_prop/comment) |
| `m_bSpellScript` | bool | **指令碼** | [`cfg.Spell.Script`](../../macro/spell_prop/script) |
| `m_bSpellInTag` | bool | **標籤** | [`cfg.Spell.InTag`](../../macro/spell_prop/intag) |
| `m_bSpellHilite` | bool | **醒目提示文字** | [`cfg.Spell.Highlight`](../../macro/spell_prop/highlight) |
| `m_bSpellHyperlink` | bool | **超連結** | [`cfg.Spell.Hyperlink`](../../macro/spell_prop/hyperlink) |
| `m_bSpellRest` | bool | **未指定的文字** | [`cfg.Spell.Rest`](../../macro/spell_prop/rest) |
| `m_bSpell` | bool | **進行拼字檢查** | [`cfg.Spell.Enabled`](../../macro/spell_prop/enabled) |
| `m_bSpellCamelCase` | bool | **支援駝峰式命名法** | [`cfg.Spell.CamelCase`](../../macro/spell_prop/camelcase) |

### 「列印」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_nPrinterMarginTop` | int | 紙張的上邊界 | - |
| `m_nPrinterMarginBottom` | int | 紙張的下邊界 | - |
| `m_nPrinterMarginLeft` | int | 紙張的左邊界 | - |
| `m_nLineSpacePrint` | char | **行間距** | [`cfg.Print.LineSpace`](../../macro/print_prop/line_space) |
| `m_bWrapPagePrint` | bool | **列印時按頁面換行** | [`cfg.Print.WrapPage`](../../macro/print_prop/wrap_page) |
| `m_nPrinterMarginRight` | int | 紙張的右邊界 | - |
| `m_bEnableHeader` | bool | 是否列印頁首 | - |
| `m_bEnableFooter` | bool | 是否列印頁尾 | - |
| `m_bPrintLineNum` | bool | **列印行號** | [`cfg.Print.ShowLineNumbers`](../../macro/print_prop/show_line_numbers) |
| `m_bIgnoreColorPrint` | bool | **忽略顏色和底線** | [`cfg.Print.IgnoreColor`](../../macro/print_prop/ignore_color) |
| `m_bPrintSeparatingLines` | bool | **繪製分隔線** | [`cfg.Print.DrawSeparatingLines`](../../macro/print_prop/draw_separating_lines) |
| `m_szHeader[MAX_HEADER]` | WCHAR | **頁首** | [`cfg.Print.Header`](../../macro/print_prop/header) |
| `m_szFooter[MAX_FOOTER]` | WCHAR | **頁尾** | [`cfg.Print.Footer`](../../macro/print_prop/footer) |

### 「語言伺服器」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_byteLsp` | BYTE | **啟用語言伺服器通訊協定**、**文件類型**、**顯示停留工具提示**、**顯示自動完成清單** | [`cfg.LanguageServer.Enabled`](../../macro/language_server_prop/enabled)、[`cfg.LanguageServer.Type`](../../macro/language_server_prop/type)、[`cfg.LanguageServer.ShowTooltip`](../../macro/language_server_prop/show_tooltip)、[`cfg.LanguageServer.ShowCompletionList`](../../macro/language_server_prop/show_completion_list) |

### 「語法檢查」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_byteValidator` | BYTE | 此頁面的所有設定 | - |

### 「字元檢查」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_byteCharCheck` | BYTE | 此頁面的所有核取方塊 | [`cfg.FileSave.PromptUnicode`](../../macro/file_save_prop/prompt_unicode) |

### 「AI 助理」頁面

| 成員 | 類型 | 設定 | 巨集屬性 |
| --- | --- | --- | --- |
| `m_byteAiAssistOutput` | BYTE | **輸出長度** | - |
| `m_byteAiAssistInput` | BYTE | **輸入長度** | - |
| `m_byteAiAssistConfPercent` | BYTE | **信心水準** | - |
| `m_byteAiAssistFlags` | BYTE | **啟用 AI 協助寫作**和其他選項 | - |

## 值

常數的名稱在 `plugin.h` 中定義。如果沒有常數，請使用數字。

| 成員 | 值 |
| --- | --- |
| `m_nWrapMode` | `WRAP_NONE`, `WRAP_BY_CHAR`, `WRAP_BY_WINDOW`, `WRAP_BY_PAPER` |
| `m_byteShowLineNum` | `LINE_NUM_SHOW` 和 `LINE_NUM_ZERO_BASE` 的組合 |
| `m_ptShowScrollBar` | `x` 是水平捲軸，`y` 是垂直捲軸。0：永不顯示，1：僅在必要時顯示，2：一律顯示 |
| `m_nEncodingRead`, `m_nEncodingNew`, `m_nEncodingWrite` | 編碼。請參閱[編碼常數](../const/encoding) |
| `m_nCrLfNew` | 0：CR+LF，1：僅 CR，2：僅 LF |
| `m_nCrLfWrite` | 0：不變更，1：CR+LF，2：僅 CR，3：僅 LF |
| `m_nCheckFileChanged` | `CHECK_FILE_CHANGED_NONE`, `CHECK_FILE_CHANGED_PROMPT`, `CHECK_FILE_CHANGED_AUTO`, `CHECK_FILE_CHANGED_EXCLUSIVE` |
| `m_bytePromptCrLf` | `PROMPT_CRLF_NONE`, `PROMPT_CRLF_PROMPT`, `PROMPT_CRLF_NO_BINARY` |
| `m_byteDetectSV` | **CSV 格式** 清單中前八個格式各佔一個位元。在預設清單中，1 是 CSV，2 是 TSV，4 是使用者定義的分隔符號 |
| `m_nMaxFindHilite` | **搜尋顏色** 的數目減 1。-1 表示不使用搜尋顏色 |
| `m_byteUntitled` | `UNTITLED_NAME` 和 `UNTITLED_NO_SEQ_NUM` 的組合 |
| `m_byteDeleteSpaceEnd` | `DELETE_SPACE_END_NO`, `DELETE_SPACE_END_YES`, `DELETE_SPACE_END_EXCEPT_CURSOR` |
| `m_bRenameBackup` | `RENAME_BACKUP_ENABLED`、`RENAME_BACKUP_DATETIME`、`BACKUP_ATTR_HIDDEN` 和 `BACKUP_ATTR_READONLY` 的組合 |
| `m_byteDefHighlight` | `DEF_HIGHLIGHT_NONE`：僅使用者定義的字串，`DEF_HIGHLIGHT_ONLY`：僅預設關鍵字，`DEF_HIGHLIGHT_ADD`：兩者 |
| `m_nSpecialSyntax` | `SPECIAL_SYNTAX_NONE`, `SPECIAL_SYNTAX_HTML`, `SPECIAL_SYNTAX_HTML_EMBEDDED`, `SPECIAL_SYNTAX_MARKDOWN` |
| `m_bQuoteType` | `QUOTE_SINGLE`、`QUOTE_DOUBLE` 和 `QUOTE_CONTINUE` 的組合 |
| `m_wParenPairBits` | 該頁面的清單中，每一對括弧對應一個位元。最低位元是第一對。 |
| `m_bRegexIndent` | `REGEX_INDENT_NONE`, `REGEX_INDENT_ALLOW_ALL`, `REGEX_INDENT_NL_ONLY` |
| `m_abUrlChar` | 每個 ASCII 字元對應一個值。0：不屬於連結，1：屬於連結，2：屬於連結，但不能位於連結的結尾 |
| `m_byteScrollFlags` | `SCROLL_FLAG_MARKS`、`SCROLL_FLAG_SHOW_MODIFIED`、`SCROLL_FLAG_SHOW_BOOKMARKS`、`SCROLL_FLAG_SHOW_FIND`、`SCROLL_FLAG_SHOW_CARET`、`SCROLL_FLAG_MINIMAP`、`SCROLL_FLAG_SHOW_ENTIRE` 和 `SCROLL_FLAG_SHOW_ARROWS` 的組合 |
| `m_byteScrollFlagsEx` | `SCROLL_FLAG_EX_SCROLL_2_LINES`、`SCROLL_FLAG_EX_3D_LOOK` 和 `SCROLL_FLAG_EX_MINIMAP_HOVER` 的組合 |
| `m_nPrinterMarginTop` 和其他三個邊界 | 1/1000 英吋 |
| `m_alfScreen`, `m_alfPrint` | 每個字元集對應一種字型。索引是 `CHARSET_DEFAULT` 或 `CHARSET_JAPANESE` 等常數。 |
| `m_byteLsp` | `LSP_ENABLED`、`LSP_SHOW_TOOLTIP`、`LSP_SHOW_COMPLETION_LIST` 和一個常數 (例如 `LSP_TYPE_PYTHON`) 的組合 |
| `m_byteValidator` | `VALIDATOR_ENABLED`、一個常數 (例如 `VALIDATOR_TYPE_JSON`)，以及 `VALIDATOR_SHOW_NONE`、`VALIDATOR_SHOW_OPENED` 和 `VALIDATOR_SHOW_ON_ERRORS` 其中之一的組合 |
| `m_byteCharCheck` | `CC_INVALID`、`CC_CHECK_SAVING`、`CC_INVISIBLE`、`CC_CONTROL`、`CC_SURROGATE`、`CC_USER_DEFINED` 和 `CC_ACCEPT_USER_DEFINED` 的組合 |
| `m_byteAiAssistFlags` | `AI_ASSIST_FLAG_ENABLED`、`AI_ASSIST_FLAG_ONLY_FORCED`、`AI_ASSIST_FLAG_DONT_SHOW_AFTER`、`AI_ASSIST_FLAG_SHOW_CONFIDENT` 和 `AI_ASSIST_SET_TEMPERATURE` 的組合 |
| `m_byteAiAssistConfPercent`, `m_byteAiAssistInput`, `m_byteAiAssistOutput` | 0 表示預設值，依序為 70、3 和 5 |

## 另請參閱

- [EmEditor 的設定 (教學)](../tutorial/editor_settings)
- [組態的所有設定](../../macro/config/settings_list)
- [Editor\_GetConfigW](../macro/editor_getconfigw)
- [Editor\_EnumConfig](../macro/editor_enumconfig)
