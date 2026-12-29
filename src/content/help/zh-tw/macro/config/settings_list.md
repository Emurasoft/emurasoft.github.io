# 組態的所有設定

本頁列出[組態屬性](../../dlg/properties/index)的設定，以及巨集用於各項設定的屬性。`cfg` 是 [`Config` 物件](index)，例如 `cfg = document.Config;`。變更設定之後，請使用 `cfg.Save();` 儲存組態。

未列在本頁的設定沒有對應的屬性。

## 「自動儲存」頁面

| 設定 | 屬性 |
| --- | --- |
| **自動儲存** | [`cfg.AutoSave.Enabled`](../auto_save_prop/enabled) |
| **自動儲存資料夾** | [`cfg.AutoSave.Folder`](../auto_save_prop/folder) |
| **分鐘** | [`cfg.AutoSave.Interval`](../auto_save_prop/interval) |
| **如果相同檔名存在時，重新命名檔案** | [`cfg.AutoSave.RenameIfSameNameExists`](../auto_save_prop/rename_if_same_name_exists) |
| **儲存到自動儲存資料夾** | [`cfg.AutoSave.SaveToFolder`](../auto_save_prop/save_to_folder) |

## 「備份」頁面

| 設定 | 屬性 |
| --- | --- |
| **備份資料夾** | [`cfg.Backup.Folder`](../backup_prop/folder) |
| **如果相同檔名存在時，重新命名檔案** | [`cfg.Backup.RenameIfSameNameExists`](../backup_prop/rename_if_same_name_exists) |
| **儲存到備份資料夾** | [`cfg.Backup.SaveToFolder`](../backup_prop/save_to_folder) |
| **資源回收筒無法使用時儲存到備份資料夾** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../backup_prop/save_to_folder_if_recycle_failed) |
| **儲存備份檔案到相同的資料夾** | [`cfg.Backup.SaveToSameFolder`](../backup_prop/save_to_same_folder) |
| **儲存備份到資源回收筒** | [`cfg.Backup.UseRecycleBin`](../backup_prop/use_recycle_bin) |

## 「顯示」頁面

| 設定 | 屬性 |
| --- | --- |
| **字元間距** | [`cfg.Display.CharacterSpace`](../display_prop/character_space) |
| **行距** | [`cfg.Display.LineSpace`](../display_prop/line_space) |
| **引用標記** | [`cfg.Display.QuoteMarks`](../display_prop/quote_marks) |
| **搜尋顏色** | [`cfg.Display.SearchColors`](../display_prop/search_colors) |

## 「新增檔案詳細資料」對話方塊

| 設定 | 屬性 |
| --- | --- |
| **編碼** | [`cfg.FileNew.Encoding`](../file_new_prop/encoding) |
| **初始資料夾** | [`cfg.FileNew.InitialFolder`](../file_new_prop/initial_folder) |
| **換行字元** | [`cfg.FileNew.ReturnMethod`](../file_new_prop/return_method) |
| **設定初始資料夾** | [`cfg.FileNew.SetInitialFolder`](../file_new_prop/set_initial_folder) |
| **範本檔案** | [`cfg.FileNew.TemplateFile`](../file_new_prop/template_file) |
| **加上 Unicode 簽名(BOM)** | [`cfg.FileNew.UnicodeSignature`](../file_new_prop/unicode_signature) |
| **使用範本** | [`cfg.FileNew.UseTemplate`](../file_new_prop/use_template) |

## 「檔案」頁面

| 設定 | 屬性 |
| --- | --- |
| **被其他程式變更時** | [`cfg.File.CheckFileChanged`](../file_prop/check_file_changed) |
| **偵測全部** | [`cfg.File.DetectAll`](../file_prop/detect_all) |
| **偵測 HTML/XML 字元集** | [`cfg.File.DetectCharset`](../file_prop/detect_charset) |
| **要偵測的 CSV 檔案** (1) | [`cfg.File.DetectCSV`](../file_prop/detect_csv) |
| **要偵測的 CSV 檔案** (2) | [`cfg.File.DetectTSV`](../file_prop/detect_tsv) |
| **要偵測的 CSV 檔案** (3) | [`cfg.File.DetectDSV`](../file_prop/detect_dsv) |
| **偵測 Unicode 簽名(BOM)** | [`cfg.File.DetectUnicodeSignature`](../file_prop/detect_unicode_signature) |
| **偵測 UTF-8** | [`cfg.File.DetectUTF8`](../file_prop/detect_utf8) |
| **檔案開啟時的編碼** | [`cfg.File.Encoding`](../file_prop/encoding) |
| **非作用中檔案不顯示完整路徑** | [`cfg.File.NoFullPathIfNotActive`](../file_prop/no_full_path_if_not_active) |
| **建立與記事本相容的日誌檔案** | [`cfg.File.NotepadDiary`](../file_prop/notepad_diary) |
| **換行字元不一致時進行提示** | [`cfg.File.PromptInconsistentReturns`](../file_prop/prompt_inconsistent_returns) |
| **發現無效字元時進行提示** | [`cfg.File.PromptInvalid`](../file_prop/prompt_invalid) |
| **發現空值字元時進行提示** | [`cfg.File.PromptNull`](../file_prop/prompt_null) |
| **顯示含完整路徑的檔名** | [`cfg.File.ShowFullPath`](../file_prop/show_full_path) |
| **預設副檔名** | [`cfg.FileSave.DefaultExtension`](../file_save_prop/default_extension) |

## 「儲存詳細資料」對話方塊

| 設定 | 屬性 |
| --- | --- |
| **總是允許儲存** | [`cfg.FileSave.AlwaysEnabled`](../file_save_prop/always_enabled) |
| **儲存時刪除空檔案** | [`cfg.FileSave.DeleteEmpty`](../file_save_prop/delete_empty) |
| **刪除行尾空格** | [`cfg.FileSave.DeleteSpacesAtEnd`](../file_save_prop/delete_spaces_at_end) |
| **編碼** | [`cfg.FileSave.Encoding`](../file_save_prop/encoding) |
| **儲存時插入換行字元** | [`cfg.FileSave.InsertReturns`](../file_save_prop/insert_returns) |
| **自動命名未命名的文件** | [`cfg.FileSave.NameUntitled`](../file_save_prop/name_untitled) |
| **使用具名實體參照** | [`cfg.FileSave.NamedEntity`](../file_save_prop/named_entity) |
| **將 Unicode 儲存為 HTML/XML 字元參照** | [`cfg.FileSave.NumericEntity`](../file_save_prop/numeric_entity) |
| **更名時在刪除舊檔前提示** | [`cfg.FileSave.PromptRename`](../file_save_prop/prompt_rename) |
| **當儲存 Unicode 為 ANSI 時提示** | [`cfg.FileSave.PromptUnicode`](../file_save_prop/prompt_unicode) |
| **換行字元** | [`cfg.FileSave.ReturnMethod`](../file_save_prop/return_method) |
| **將 Tab 儲存為空格** | [`cfg.FileSave.TabsAsSpaces`](../file_save_prop/tabs_as_spaces) |
| **加上 Unicode 簽名(BOM)** | [`cfg.FileSave.UnicodeSignature`](../file_save_prop/unicode_signature) |

## 「自訂字型」對話方塊

| 設定 | 屬性 |
| --- | --- |
| **採用顯示字型作為印表機字型** | [`cfg.Font.SameFontPrint`](../font_prop/same_font_print) |
| **在下面的清單中包含預設印表機字型** | [`cfg.Font.UsePrinterFont`](../font_prop/use_printer_font) |

## 「一般」頁面

| 設定 | 屬性 |
| --- | --- |
| **允許插入控制字元** | [`cfg.General.AllowControlCharacter`](../general_prop/allow_control_character) |
| **行和欄顯示為** | [`cfg.General.LineColumnMode`](../general_prop/line_column_mode) |
| **顯示從 0 開始的行/欄號** | [`cfg.General.LineNumbersZeroBase`](../general_prop/line_numbers_zero_base) |
| **標準行邊界** | [`cfg.General.MarginNormal`](../general_prop/margin_normal) |
| **引用行邊界** | [`cfg.General.MarginQuote`](../general_prop/margin_quote) |
| **視窗左邊緣不顯示空白** | [`cfg.General.NoSpaceEdge`](../general_prop/no_space_edge) |
| **執行輸入法編輯程式** | [`cfg.General.OpenIME`](../general_prop/open_ime) |
| **一律以系統預設編碼貼上** | [`cfg.General.PasteAnsi`](../general_prop/paste_ansi) |
| **在剪貼簿上保留換行字元(CR/LF)** | [`cfg.General.PreserveReturnsClipboard`](../general_prop/preserve_returns_clipboard) |
| **引用字元** | [`cfg.General.QuoteCharacter`](../general_prop/quote_character) |
| **顯示行號** | [`cfg.General.ShowLineNumbers`](../general_prop/show_line_numbers) |
| **顯示頁碼** | [`cfg.General.ShowPage`](../general_prop/show_page) |
| **顯示尺規** | [`cfg.General.ShowRuler`](../general_prop/show_ruler) |
| **啟用虛擬空格** | [`cfg.General.VirtualSpace`](../general_prop/virtual_space) |
| **自動換行** | [`cfg.General.WrapMode`](../general_prop/wrap_mode) |

## 「醒目提示 (1)」頁面

| 設定 | 屬性 |
| --- | --- |
| **啟用關鍵字醒目提示** | [`cfg.Highlight.Enabled`](../highlight_prop/enabled) |
| **起始標籤** | [`cfg.Highlight.TagBegin`](../highlight_prop/tag_begin) |
| **結束標籤** | [`cfg.Highlight.TagEnd`](../highlight_prop/tag_end) |

## 「醒目提示 (2)」頁面

| 設定 | 屬性 |
| --- | --- |
| **自動完成括弧/引號** | [`cfg.Highlight.AutoCompleteBrackets`](../highlight_prop/auto_complete_brackets) |
| **註解** - **開始** | [`cfg.Highlight.CommentBegin`](../highlight_prop/comment_begin) |
| **註解** - **結束** | [`cfg.Highlight.CommentEnd`](../highlight_prop/comment_end) |
| **引號內的字串** - **逸出字元** | [`cfg.Highlight.EscapeCharacter`](../highlight_prop/escape_character) |
| **醒目提示配對括弧** | [`cfg.Highlight.HighlightMatchingBrackets`](../highlight_prop/highlight_matching_brackets) |
| **醒目提示配對標籤** | [`cfg.Highlight.HighlightMatchingTag`](../highlight_prop/highlight_matching_tag) |
| **註解** - **行註解** (1) | [`cfg.Highlight.LineComment1`](../highlight_prop/line_comment1) |
| **註解** - **行註解** (2) | [`cfg.Highlight.LineComment2`](../highlight_prop/line_comment2) |
| **引號內的字串** - **延續到下一行** | [`cfg.Highlight.QuoteContinue`](../highlight_prop/quote_continue) |
| **引號內的字串** - **雙引號** | [`cfg.Highlight.QuoteDouble`](../highlight_prop/quote_double) |
| **引號內的字串** - **單引號** | [`cfg.Highlight.QuoteSingle`](../highlight_prop/quote_single) |
| **指令碼** - **開始** | [`cfg.Highlight.ScriptBegin`](../highlight_prop/script_begin) |
| **指令碼** - **結束** | [`cfg.Highlight.ScriptEnd`](../highlight_prop/script_end) |
| **特殊語法** | [`cfg.Highlight.SpecialSyntax`](../highlight_prop/special_syntax) |

## 「連結」頁面

| 設定 | 屬性 |
| --- | --- |
| **主動字串** - **HTML 字元參考** | [`cfg.Highlight.HighlightCharRef`](../highlight_prop/highlight_char_ref) |
| **URI 和電子郵件地址可包含全形 Unicode 字元** | [`cfg.Link.DBCharURL`](../link_prop/dbc_har_url) |
| **僅允許按兩下** | [`cfg.Link.DoubleClickOnly`](../link_prop/double_click_only) |
| **URI 和電子郵件地址可包含半形 Unicode 字元** | [`cfg.Link.KanaURL`](../link_prop/kana_url) |
| **識別這些字元** | [`cfg.Link.URLCharacters`](../link_prop/url_characters) |
| **結尾處不允許的字元** | [`cfg.Link.URLCharactersNotEnd`](../link_prop/url_characters_not_end) |

## 「Tab/縮排」對話方塊

| 設定 | 屬性 |
| --- | --- |
| **啟用自動縮排** | [`cfg.Indent.AutoIndent`](../indent_prop/auto_indent) |
| **開始縮排** | [`cfg.Indent.Begin`](../indent_prop/begin) |
| **結束縮排** | [`cfg.Indent.End`](../indent_prop/end) |
| **語句結尾** | [`cfg.Indent.EndOfStatement`](../indent_prop/end_of_statement) |
| **忽略規則運算式後的內容** | [`cfg.Indent.IgnoreAfter`](../indent_prop/ignore_after) |
| **縮排間距** | [`cfg.Indent.IndentColumns`](../indent_prop/indent_columns) |
| **以空格取代 Tab** | [`cfg.Indent.InsertSpaces`](../indent_prop/insert_spaces) |
| **使用規則運算式** | [`cfg.Indent.RegExp`](../indent_prop/reg_exp) |
| **Tab 間距** | [`cfg.Indent.TabColumns`](../indent_prop/tab_columns) |
| **換行縮排** | [`cfg.Indent.WrapIndent`](../indent_prop/wrap_indent) |

## 「語言伺服器」頁面

| 設定 | 屬性 |
| --- | --- |
| **啟用語言伺服器通訊協定** | [`cfg.LanguageServer.Enabled`](../language_server_prop/enabled) |
| **顯示自動完成清單** | [`cfg.LanguageServer.ShowCompletionList`](../language_server_prop/show_completion_list) |
| **顯示停留工具提示** | [`cfg.LanguageServer.ShowTooltip`](../language_server_prop/show_tooltip) |
| **文件類型** | [`cfg.LanguageServer.Type`](../language_server_prop/type) |

## 「段落標記」頁面

| 設定 | 屬性 |
| --- | --- |
| **以不同標記顯示 CR 和 LF** | [`cfg.Mark.CrLfDifferent`](../mark_prop/cr_lf_different) |
| **顯示控制字元** | [`cfg.Mark.ShowControlCharacters`](../mark_prop/show_control_characters) |
| **顯示全形空格** | [`cfg.Mark.ShowDBSpaces`](../mark_prop/show_db_spaces) |
| **顯示檔案末尾** | [`cfg.Mark.ShowEOF`](../mark_prop/show_eof) |
| **顯示縮排輔助線** | [`cfg.Mark.ShowIndentGuides`](../mark_prop/show_indent_guides) |
| **顯示換行字元** | [`cfg.Mark.ShowReturns`](../mark_prop/show_returns) |
| **顯示空格** | [`cfg.Mark.ShowSpaces`](../mark_prop/show_spaces) |
| **顯示定位點** | [`cfg.Mark.ShowTabs`](../mark_prop/show_tabs) |
| **顯示使用者定義的輔助線** | [`cfg.Mark.ShowUserDefinedGuides`](../mark_prop/show_user_defined_guides) |

## 「不換行」頁面

| 設定 | 屬性 |
| --- | --- |
| **啟用不自動換行單字** | [`cfg.NoWrap.Enabled`](../no_wrap_prop/enabled) |

## 「列印」頁面

| 設定 | 屬性 |
| --- | --- |
| **繪製分隔線** | [`cfg.Print.DrawSeparatingLines`](../print_prop/draw_separating_lines) |
| **頁尾** | [`cfg.Print.Footer`](../print_prop/footer) |
| **頁首** | [`cfg.Print.Header`](../print_prop/header) |
| **忽略顏色和底線** | [`cfg.Print.IgnoreColor`](../print_prop/ignore_color) |
| **行間距** | [`cfg.Print.LineSpace`](../print_prop/line_space) |
| **列印行號** | [`cfg.Print.ShowLineNumbers`](../print_prop/show_line_numbers) |
| **列印時按頁面換行** | [`cfg.Print.WrapPage`](../print_prop/wrap_page) |

## 「捲動」頁面

| 設定 | 屬性 |
| --- | --- |
| **每次捲動兩行** | [`cfg.Scroll.DoubleLineScroll`](../scroll_prop/double_line_scroll) |
| **加快移動游標** | [`cfg.Scroll.FastCursorMove`](../scroll_prop/fast_cursor_move) |
| **捲動半頁** | [`cfg.Scroll.HalfPage`](../scroll_prop/half_page) |
| **水平捲軸** | [`cfg.Scroll.HorizontalBar`](../scroll_prop/horizontal_bar) |
| **水平格線** | [`cfg.Scroll.HorizontalGrid`](../scroll_prop/horizontal_grid) |
| **水平線** | [`cfg.Scroll.HorizontalLine`](../scroll_prop/horizontal_line) |
| **總是允許1頁水平捲動** | [`cfg.Scroll.HorizontalPage`](../scroll_prop/horizontal_page) |
| **透過捲動來移動游標** | [`cfg.Scroll.MoveCursorScroll`](../scroll_prop/move_cursor_scroll) |
| **只在現用窗格中顯示捲軸** | [`cfg.Scroll.ShowOnlyActive`](../scroll_prop/show_only_active) |
| **平滑捲動** | [`cfg.Scroll.Smooth`](../scroll_prop/smooth) |
| **速度** | [`cfg.Scroll.SmoothSpeed`](../scroll_prop/smooth_speed) |
| **垂直捲軸** | [`cfg.Scroll.VerticalBar`](../scroll_prop/vertical_bar) |
| **垂直線** | [`cfg.Scroll.VerticalLine`](../scroll_prop/vertical_line) |
| **總是允許1頁垂直捲動** | [`cfg.Scroll.VerticalPage`](../scroll_prop/vertical_page) |

## 「拼字檢查」頁面

| 設定 | 屬性 |
| --- | --- |
| **支援駝峰式命名法** | [`cfg.Spell.CamelCase`](../spell_prop/camelcase) |
| **註解** | [`cfg.Spell.Comment`](../spell_prop/comment) |
| **雙引號中的字串** | [`cfg.Spell.DoubleQuotes`](../spell_prop/doublequotes) |
| **進行拼字檢查** | [`cfg.Spell.Enabled`](../spell_prop/enabled) |
| **醒目提示文字** | [`cfg.Spell.Highlight`](../spell_prop/highlight) |
| **超連結** | [`cfg.Spell.Hyperlink`](../spell_prop/hyperlink) |
| **標籤** | [`cfg.Spell.InTag`](../spell_prop/intag) |
| **引用行** | [`cfg.Spell.Quote`](../spell_prop/quote) |
| **未指定的文字** | [`cfg.Spell.Rest`](../spell_prop/rest) |
| **指令碼** | [`cfg.Spell.Script`](../spell_prop/script) |
| **單引號中的字串** | [`cfg.Spell.SingleQuotes`](../spell_prop/singlequotes) |

## 「換行」頁面

| 設定 | 屬性 |
| --- | --- |
| **換行時遵守以下字元限制** | [`cfg.Wrap.Kinsoku`](../wrap_prop/kinsoku) |
| **行首處不允許** | [`cfg.Wrap.KinsokuBegin`](../wrap_prop/kinsoku_begin) |
| **行尾處不允許** | [`cfg.Wrap.KinsokuEnd`](../wrap_prop/kinsoku_end) |
| **自動換行** | [`cfg.Wrap.WordWrap`](../wrap_prop/word_wrap) |
| **允許符號後自動換行** | [`cfg.Wrap.WordWrapAfterMarks`](../wrap_prop/word_wrap_after_marks) |

## 清單

這些屬性是集合。每個顏色、字型、單字或快速鍵在集合中都是一個項目。

| 清單 | 屬性 |
| --- | --- |
| 顏色 | [`cfg.Display.ColorList`](../display_prop/color_list) |
| 搜尋字串的顏色 | [`cfg.Display.SearchList`](../display_prop/search_list) |
| 畫面上的字型 | [`cfg.Font.DisplayList`](../font_prop/display_list) |
| 列印用的字型 | [`cfg.Font.PrintList`](../font_prop/print_list) |
| 醒目提示的單字 | [`cfg.Highlight.List`](../highlight_prop/list) |
| 快速鍵 | [`cfg.Keyboard.List`](../keyboard_prop/list) |
| 不在行尾拆開的單字 | [`cfg.NoWrap.List`](../no_wrap_prop/list) |

## 另請參閱

- [讀取和變更設定 (教學)](../tutorial/tutorial_settings)
