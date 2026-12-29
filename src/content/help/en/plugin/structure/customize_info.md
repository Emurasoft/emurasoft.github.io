# CCustomizeInfo Class

Contains the properties of a [configuration](../../howto/customize/config_select). `plugin.h` defines it. {{win}}

No message uses this structure directly. A plug-in reads it with `GetProfileBinary` of the [framework](../framework/index), and writes it with `WriteProfileBinary`. After that, it calls [`Editor_LoadConfigW`](../macro/editor_loadconfigw). For examples, see [Settings of EmEditor (Tutorial)](../tutorial/editor_settings).

```cpp
CCustomizeInfo cust;   // the constructor sets all members to 0
GetProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD );
```

The second parameter is the name of the configuration, for example `L"Text"`.

## Members That You Cannot Read in This Way

`SIZE_OF_CUSTOMIZE_INFO_OLD` includes all members up to `m_szMultiCommentEnd`. EmEditor saves the following members in another place, so `GetProfileBinary` does not return them, and they stay empty:

- `m_szRegexIgnoreIndent`, `m_szRegexIndentBegin`, `m_szRegexIndentEnd`, `m_szRegexIndentStatement`
- `m_szNewLineComment1`, `m_szNewLineComment2`
- `m_szInitialFolder`, `m_szTemplateFile`

If you need them, use the properties of a macro that are in the tables below.

## Members

Each table has the name of a page in the [properties of a configuration](../../dlg/properties/index). The last column is the property of the macro object `Config`. Its page explains the setting. Members that are not in the tables are old or reserved: do not change them.

### General page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nWrapMode` | BYTE | **Wrap by** | [`cfg.General.WrapMode`](../../macro/general_prop/wrap_mode) |
| `m_nMarginNormal` | int | **Normal line margin** | [`cfg.General.MarginNormal`](../../macro/general_prop/margin_normal) |
| `m_nMarginQuote` | int | **Quoted line margin** | [`cfg.General.MarginQuote`](../../macro/general_prop/margin_quote) |
| `m_bPasteAnsi` | bool | **Always paste as the system default encoding** | [`cfg.General.PasteAnsi`](../../macro/general_prop/paste_ansi) |
| `m_bNoSpaceEdge` | bool | **No space at the left edge of the window** | [`cfg.General.NoSpaceEdge`](../../macro/general_prop/no_space_edge) |
| `m_bVirtualSpace` | bool | **Enable virtual space** | [`cfg.General.VirtualSpace`](../../macro/general_prop/virtual_space) |
| `m_byteShowLineNum` | BYTE | **Show line numbers**, **Show zero-based line/column numbers** | [`cfg.General.ShowLineNumbers`](../../macro/general_prop/show_line_numbers), [`cfg.General.LineNumbersZeroBase`](../../macro/general_prop/line_numbers_zero_base) |
| `m_bShowLogicalLine` | BYTE | **Display line and column numbers as** | [`cfg.General.LineColumnMode`](../../macro/general_prop/line_column_mode) |
| `m_bShowRuler` | bool | **Show ruler** | [`cfg.General.ShowRuler`](../../macro/general_prop/show_ruler) |
| `m_bControlIME` | bool | **Run input method editor** | [`cfg.General.OpenIME`](../../macro/general_prop/open_ime) |
| `m_bAllowCtrlChars` | bool | **Allow inserting control characters** | [`cfg.General.AllowControlCharacter`](../../macro/general_prop/allow_control_character) |
| `m_bShowPage` | bool | **Show page numbers** | [`cfg.General.ShowPage`](../../macro/general_prop/show_page) |
| `m_bNoChangeCrLf` | bool | **Preserve newline characters on the clipboard** | [`cfg.General.PreserveReturnsClipboard`](../../macro/general_prop/preserve_returns_clipboard) |
| `m_szPrefix[MAX_PREFIX_LENGTH]` | WCHAR | **Quote character** | [`cfg.General.QuoteCharacter`](../../macro/general_prop/quote_character) |

### Highlight (1) page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_byteDefHighlight` | BYTE | Which keywords are highlighted | - |
| `m_bHilite` | bool | **Enable keyword highlight** | [`cfg.Highlight.Enabled`](../../macro/highlight_prop/enabled) |
| `m_chTagLeft` | WCHAR | **Begin tag** | [`cfg.Highlight.TagBegin`](../../macro/highlight_prop/tag_begin) |
| `m_chTagRight` | WCHAR | **End tag** | [`cfg.Highlight.TagEnd`](../../macro/highlight_prop/tag_end) |

### Highlight (2) page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_wParenPairBits` | WORD | **Bracket pairs** | - |
| `m_bAutoCompleteParen` | bool | **Auto-complete brackets/quotation marks** | [`cfg.Highlight.AutoCompleteBrackets`](../../macro/highlight_prop/auto_complete_brackets) |
| `m_nSpecialSyntax` | BYTE | **Special syntax** | [`cfg.Highlight.SpecialSyntax`](../../macro/highlight_prop/special_syntax) |
| `m_chEscape` | WCHAR | **Strings enclosed in quotation marks** - **Escape character** | [`cfg.Highlight.EscapeCharacter`](../../macro/highlight_prop/escape_character) |
| `m_bHighlightMatchingTag` | bool | **Highlight matching tag** | [`cfg.Highlight.HighlightMatchingTag`](../../macro/highlight_prop/highlight_matching_tag) |
| `m_bHiliteCorresParen` | bool | **Highlight matching brackets** | [`cfg.Highlight.HighlightMatchingBrackets`](../../macro/highlight_prop/highlight_matching_brackets) |
| `m_bQuoteType` | BYTE | **Strings enclosed in quotation marks** - **Single quotation marks**, **Strings enclosed in quotation marks** - **Double quotation marks**, **Strings enclosed in quotation marks** - **Continue to the next line** | [`cfg.Highlight.QuoteSingle`](../../macro/highlight_prop/quote_single), [`cfg.Highlight.QuoteDouble`](../../macro/highlight_prop/quote_double), [`cfg.Highlight.QuoteContinue`](../../macro/highlight_prop/quote_continue) |
| `m_szScriptBegin[MAX_SCRIPT_BEGIN]` | WCHAR | **Script** - **Begin** | [`cfg.Highlight.ScriptBegin`](../../macro/highlight_prop/script_begin) |
| `m_szScriptEnd[MAX_SCRIPT_END]` | WCHAR | **Script** - **End** | [`cfg.Highlight.ScriptEnd`](../../macro/highlight_prop/script_end) |
| `m_szMultiCommentBegin[MAX_MULTI_COMMENT_BEGIN]` | WCHAR | **Comments** - **Begin** | [`cfg.Highlight.CommentBegin`](../../macro/highlight_prop/comment_begin) |
| `m_szMultiCommentEnd[MAX_MULTI_COMMENT_END]` | WCHAR | **Comments** - **End** | [`cfg.Highlight.CommentEnd`](../../macro/highlight_prop/comment_end) |
| `m_szNewLineComment1[MAX_NEW_LINE_COMMENT]` | WCHAR | **Comments** - **Line comment** (1) | [`cfg.Highlight.LineComment1`](../../macro/highlight_prop/line_comment1) |
| `m_szNewLineComment2[MAX_NEW_LINE_COMMENT]` | WCHAR | **Comments** - **Line comment** (2) | [`cfg.Highlight.LineComment2`](../../macro/highlight_prop/line_comment2) |

### Display page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nLineSpace` | char | **Line spacing** | [`cfg.Display.LineSpace`](../../macro/display_prop/line_space) |
| `m_nCharSpace` | char | **Character spacing** | [`cfg.Display.CharacterSpace`](../../macro/display_prop/character_space) |
| `m_nMaxFindHilite` | int | **Search colors** | [`cfg.Display.SearchColors`](../../macro/display_prop/search_colors) |
| `m_szPrefixList[MAX_PREFIX_LIST]` | WCHAR | **Quote marks** | [`cfg.Display.QuoteMarks`](../../macro/display_prop/quote_marks) |

### Customize Font dialog box

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_alfScreen[MAX_CHARSET]` | LOGFONTW | Display fonts | - |
| `m_alfPrint[MAX_CHARSET]` | LOGFONTW | Printer fonts | - |
| `m_bFixedPitchFont` | bool | **Show fixed pitch fonts only** | - |
| `m_bUsePrinterFont` | bool | **Include default printer fonts in the lists below** | [`cfg.Font.UsePrinterFont`](../../macro/font_prop/use_printer_font) |
| `m_bSameFontPrint` | bool | **Use display font as printer font** | [`cfg.Font.SameFontPrint`](../../macro/font_prop/same_font_print) |

### Link page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nAS` | UINT | **Active String** - **HTML character reference** and other options | [`cfg.Highlight.HighlightCharRef`](../../macro/highlight_prop/highlight_char_ref) |
| `m_bRememberVisitedLinks` | bool | **Remember visited links** | - |
| `m_abUrlChar[128]` | BYTE | **Recognize these characters**, **Characters not allowed at end** | [`cfg.Link.URLCharacters`](../../macro/link_prop/url_characters), [`cfg.Link.URLCharactersNotEnd`](../../macro/link_prop/url_characters_not_end) |
| `m_bLinkDblclick` | bool | **Enable double-clicking only** | [`cfg.Link.DoubleClickOnly`](../../macro/link_prop/double_click_only) |
| `m_bDBCharUrl` | bool | **URIs and mail addresses can include full-width Unicode characters** | [`cfg.Link.DBCharURL`](../../macro/link_prop/dbc_har_url) |
| `m_bKanaUrl` | bool | **URIs and mail addresses can include half-width Unicode characters** | [`cfg.Link.KanaURL`](../../macro/link_prop/kana_url) |

### Tab/Indent dialog box

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nTabSpace` | int | **Tab columns** | [`cfg.Indent.TabColumns`](../../macro/indent_prop/tab_columns) |
| `m_bInsertSpacesTab` | bool | **Insert spaces for tabs** | [`cfg.Indent.InsertSpaces`](../../macro/indent_prop/insert_spaces) |
| `m_chIndentBegin` | WCHAR | **Begin indent** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_chIndentEnd` | WCHAR | **End indent** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_chEndOfStatement` | WCHAR | **End of statement** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |
| `m_nIndentSpace` | int | **Indent columns** | [`cfg.Indent.IndentColumns`](../../macro/indent_prop/indent_columns) |
| `m_bRegexIndent` | BYTE | **Use regular expressions** | [`cfg.Indent.RegExp`](../../macro/indent_prop/reg_exp) |
| `m_bAutoIndent` | bool | **Enable auto indent** | [`cfg.Indent.AutoIndent`](../../macro/indent_prop/auto_indent) |
| `m_bWrapIndent` | BYTE | **Wrap indent** | [`cfg.Indent.WrapIndent`](../../macro/indent_prop/wrap_indent) |
| `m_szRegexIgnoreIndent[MAX_REGEX_INDENT]` | WCHAR | **Ignore after (regular expression)** | [`cfg.Indent.IgnoreAfter`](../../macro/indent_prop/ignore_after) |
| `m_szRegexIndentBegin[MAX_REGEX_INDENT]` | WCHAR | **Begin indent** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_szRegexIndentEnd[MAX_REGEX_INDENT]` | WCHAR | **End indent** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_szRegexIndentStatement[MAX_REGEX_INDENT]` | WCHAR | **End of statement** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |

### Wrap page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_bWordWrap` | bool | **Word wrap** | [`cfg.Wrap.WordWrap`](../../macro/wrap_prop/word_wrap) |
| `m_bKinsokuWrap` | bool | **Wrap these characters** | [`cfg.Wrap.Kinsoku`](../../macro/wrap_prop/kinsoku) |
| `m_bWordWrapMark` | bool | **Enable word wrap after marks** | [`cfg.Wrap.WordWrapAfterMarks`](../../macro/wrap_prop/word_wrap_after_marks) |
| `m_szKinsokuBegin[MAX_KINSOKU_BEGIN]` | WCHAR | **Not allowed at line start** | [`cfg.Wrap.KinsokuBegin`](../../macro/wrap_prop/kinsoku_begin) |
| `m_szKinsokuEnd[MAX_KINSOKU_END]` | WCHAR | **Not allowed at line end** | [`cfg.Wrap.KinsokuEnd`](../../macro/wrap_prop/kinsoku_end) |

### No Wrap page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_bFaceWrap` | bool | **Enable no-wrap words** | [`cfg.NoWrap.Enabled`](../../macro/no_wrap_prop/enabled) |

### Marks page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_bShowUserDefinedGuides` | bool | **Show user-defined guides** | [`cfg.Mark.ShowUserDefinedGuides`](../../macro/mark_prop/show_user_defined_guides) |
| `m_bTrackChanges` | bool | **Highlight changed/saved lines** | - |
| `m_bShowIndentGuides` | bool | **Show indent guides** | [`cfg.Mark.ShowIndentGuides`](../../macro/mark_prop/show_indent_guides) |
| `m_bShowEOF` | bool | **Show end of file** | [`cfg.Mark.ShowEOF`](../../macro/mark_prop/show_eof) |
| `m_bShowCR` | bool | **Show newline characters** | [`cfg.Mark.ShowReturns`](../../macro/mark_prop/show_returns) |
| `m_bShowTab` | bool | **Show tabs** | [`cfg.Mark.ShowTabs`](../../macro/mark_prop/show_tabs) |
| `m_bCrLfSeparateMark` | bool | **Show CR and LF with different marks** | [`cfg.Mark.CrLfDifferent`](../../macro/mark_prop/cr_lf_different) |
| `m_bShowDbSpace` | bool | **Show wide spaces** | [`cfg.Mark.ShowDBSpaces`](../../macro/mark_prop/show_db_spaces) |
| `m_bShowSpace` | bool | **Show spaces** | [`cfg.Mark.ShowSpaces`](../../macro/mark_prop/show_spaces) |
| `m_bShowControl` | bool | **Show control characters** | [`cfg.Mark.ShowControlCharacters`](../../macro/mark_prop/show_control_characters) |

### Scroll page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_ptShowScrollBar` | POINT | **Horizontal scroll bar**, **Vertical scroll bar** | [`cfg.Scroll.HorizontalBar`](../../macro/scroll_prop/horizontal_bar), [`cfg.Scroll.VerticalBar`](../../macro/scroll_prop/vertical_bar) |
| `m_byteMinimapAspectPercent` | BYTE | **Minimap** - **Aspect ratio** | - |
| `m_byteScrollFlags` | BYTE | Markers on the vertical scroll bar, and the minimap | - |
| `m_bShowOneLineAbove` | bool | **Always show one line above/below cursor** | - |
| `m_byteMinimapZoomPercent` | BYTE | **Minimap** - **Zoom** | - |
| `m_bShowScrollOnlyActive` | bool | **Show scroll bars only in active pane** | [`cfg.Scroll.ShowOnlyActive`](../../macro/scroll_prop/show_only_active) |
| `m_byteSmoothScrollSpeed` | BYTE | **Speed** | [`cfg.Scroll.SmoothSpeed`](../../macro/scroll_prop/smooth_speed) |
| `m_bHorzGrid` | bool | **Horizontal Grid** | [`cfg.Scroll.HorizontalGrid`](../../macro/scroll_prop/horizontal_grid) |
| `m_bPageVScroll` | bool | **Always enable one page vertical scroll** | [`cfg.Scroll.VerticalPage`](../../macro/scroll_prop/vertical_page) |
| `m_bPageHScroll` | bool | **Always enable one page horizontal scroll** | [`cfg.Scroll.HorizontalPage`](../../macro/scroll_prop/horizontal_page) |
| `m_bHalfPageScroll` | bool | **Scroll half page** | [`cfg.Scroll.HalfPage`](../../macro/scroll_prop/half_page) |
| `m_bMoveCursorScroll` | bool | **Move cursor by scrolling** | [`cfg.Scroll.MoveCursorScroll`](../../macro/scroll_prop/move_cursor_scroll) |
| `m_bHorzLine` | bool | **Horizontal line** | [`cfg.Scroll.HorizontalLine`](../../macro/scroll_prop/horizontal_line) |
| `m_bVertLine` | bool | **Vertical line** | [`cfg.Scroll.VerticalLine`](../../macro/scroll_prop/vertical_line) |
| `m_byteScrollFlagsEx` | BYTE | **Double line scroll** and other options | [`cfg.Scroll.DoubleLineScroll`](../../macro/scroll_prop/double_line_scroll) |
| `m_bFastKeyRepeat` | bool | **Faster cursor movement** | [`cfg.Scroll.FastCursorMove`](../../macro/scroll_prop/fast_cursor_move) |
| `m_bSmoothScroll` | bool | **Smooth scroll** | [`cfg.Scroll.Smooth`](../../macro/scroll_prop/smooth) |

### File page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nEncodingRead` | int | **Opening encoding** | [`cfg.File.Encoding`](../../macro/file_prop/encoding) |
| `m_bPreferUtf8` | bool | **Prefer UTF-8** | - |
| `m_nCheckFileChanged` | BYTE | **Changed by another program** | [`cfg.File.CheckFileChanged`](../../macro/file_prop/check_file_changed) |
| `m_bCheckFileDeleted` | bool | **Prompt if the file is deleted** | - |
| `m_bPromptInvalidChar` | bool | **Prompt if an invalid character is found** | [`cfg.File.PromptInvalid`](../../macro/file_prop/prompt_invalid) |
| `m_byteDetectSV` | BYTE | **CSV files to detect** (1), **CSV files to detect** (2), **CSV files to detect** (3) | [`cfg.File.DetectCSV`](../../macro/file_prop/detect_csv), [`cfg.File.DetectTSV`](../../macro/file_prop/detect_tsv), [`cfg.File.DetectDSV`](../../macro/file_prop/detect_dsv) |
| `m_bNotepadDiary` | bool | **Notepad-compatible diary** | [`cfg.File.NotepadDiary`](../../macro/file_prop/notepad_diary) |
| `m_bPromptNullFile` | bool | **Prompt if a null character is found** | [`cfg.File.PromptNull`](../../macro/file_prop/prompt_null) |
| `m_bytePromptCrLf` | BYTE | **Prompt about inconsistent newline characters** | [`cfg.File.PromptInconsistentReturns`](../../macro/file_prop/prompt_inconsistent_returns) |
| `m_bFullPath` | bool | **Show the file name with the full path** | [`cfg.File.ShowFullPath`](../../macro/file_prop/show_full_path) |
| `m_bDetectUnicode` | bool | **Detect Unicode signature (BOM)** | [`cfg.File.DetectUnicodeSignature`](../../macro/file_prop/detect_unicode_signature) |
| `m_bNoFullPathIfNotActive` | bool | **Without the full path if not active** | [`cfg.File.NoFullPathIfNotActive`](../../macro/file_prop/no_full_path_if_not_active) |
| `m_bDetectUTF8` | bool | **Detect UTF-8** | [`cfg.File.DetectUTF8`](../../macro/file_prop/detect_utf8) |
| `m_bDetectCharset` | bool | **Detect HTML/XML charset** | [`cfg.File.DetectCharset`](../../macro/file_prop/detect_charset) |
| `m_bDetectAll` | bool | **Detect all** | [`cfg.File.DetectAll`](../../macro/file_prop/detect_all) |

### New File Details dialog box

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nEncodingNew` | UINT | **Encoding** | [`cfg.FileNew.Encoding`](../../macro/file_new_prop/encoding) |
| `m_nCrLfNew` | BYTE | **Newline character** | [`cfg.FileNew.ReturnMethod`](../../macro/file_new_prop/return_method) |
| `m_bNewTemplate` | bool | **Use template** | [`cfg.FileNew.UseTemplate`](../../macro/file_new_prop/use_template) |
| `m_bInitialFolder` | bool | **Set initial folder** | [`cfg.FileNew.SetInitialFolder`](../../macro/file_new_prop/set_initial_folder) |
| `m_bSignatureNew` | bool | **Add a Unicode signature (BOM)** | [`cfg.FileNew.UnicodeSignature`](../../macro/file_new_prop/unicode_signature) |
| `m_szInitialFolder[MAX_PATH]` | WCHAR | **Initial Folder** | [`cfg.FileNew.InitialFolder`](../../macro/file_new_prop/initial_folder) |
| `m_szTemplateFile[MAX_PATH]` | WCHAR | **Template file** | [`cfg.FileNew.TemplateFile`](../../macro/file_new_prop/template_file) |

### Save Details dialog box

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nEncodingWrite` | int | **Encoding** | [`cfg.FileSave.Encoding`](../../macro/file_save_prop/encoding) |
| `m_nCrLfWrite` | BYTE | **Newline character** | [`cfg.FileSave.ReturnMethod`](../../macro/file_save_prop/return_method) |
| `m_bEnsureFinalNL` | bool | **Ensure there is a newline at the end of each file** | - |
| `m_bSaveAsNameEntity` | bool | **Use Named Entity Reference** | [`cfg.FileSave.NamedEntity`](../../macro/file_save_prop/named_entity) |
| `m_byteUntitled` | BYTE | **Automatically name Untitled document** | [`cfg.FileSave.NameUntitled`](../../macro/file_save_prop/name_untitled) |
| `m_bPromptRename` | bool | **Prompt before deleting the old file when renaming** | [`cfg.FileSave.PromptRename`](../../macro/file_save_prop/prompt_rename) |
| `m_bSaveTabToSpace` | bool | **Save Tabs as Spaces** | [`cfg.FileSave.TabsAsSpaces`](../../macro/file_save_prop/tabs_as_spaces) |
| `m_bSaveInsertCR` | bool | **Insert Newline characters when saving** | [`cfg.FileSave.InsertReturns`](../../macro/file_save_prop/insert_returns) |
| `m_bDeleteEmpty` | bool | **Delete empty files when saving** | [`cfg.FileSave.DeleteEmpty`](../../macro/file_save_prop/delete_empty) |
| `m_bSaveNotModified` | bool | **Always enable saving** | [`cfg.FileSave.AlwaysEnabled`](../../macro/file_save_prop/always_enabled) |
| `m_bSignatureWrite` | bool | **Add a Unicode signature (BOM)** | [`cfg.FileSave.UnicodeSignature`](../../macro/file_save_prop/unicode_signature) |
| `m_byteDeleteSpaceEnd` | BYTE | **Delete spaces at end of lines** | [`cfg.FileSave.DeleteSpacesAtEnd`](../../macro/file_save_prop/delete_spaces_at_end) |
| `m_bSaveAsEntity` | bool | **Save Unicode as HTML/XML character reference** | [`cfg.FileSave.NumericEntity`](../../macro/file_save_prop/numeric_entity) |
| `m_szDefExt[MAX_DEF_EXT]` | WCHAR | **Default extension** | [`cfg.FileSave.DefaultExtension`](../../macro/file_save_prop/default_extension) |

### Auto Save page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nAutoSaveTime` | UINT | **Minutes** | [`cfg.AutoSave.Interval`](../../macro/auto_save_prop/interval) |
| `m_bAutoSave` | bool | **Auto save** | [`cfg.AutoSave.Enabled`](../../macro/auto_save_prop/enabled) |
| `m_bAutoSaveFolder` | bool | **Save to auto save folder** | [`cfg.AutoSave.SaveToFolder`](../../macro/auto_save_prop/save_to_folder) |
| `m_bRenameAutoSave` | bool | **Rename if the file name already exists** | [`cfg.AutoSave.RenameIfSameNameExists`](../../macro/auto_save_prop/rename_if_same_name_exists) |
| `m_szAutoSavePath[MAX_PATH]` | WCHAR | **Auto save folder** | [`cfg.AutoSave.Folder`](../../macro/auto_save_prop/folder) |

### Backup page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_bUseRecycleBin` | bool | **Use Recycle Bin for backup** | [`cfg.Backup.UseRecycleBin`](../../macro/backup_prop/use_recycle_bin) |
| `m_bBackupFolder` | bool | **Save backups to backup folder** | [`cfg.Backup.SaveToFolder`](../../macro/backup_prop/save_to_folder) |
| `m_bFolderIfRecycleFailed` | bool | **Save to backup folder if the Recycle Bin is not available** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../../macro/backup_prop/save_to_folder_if_recycle_failed) |
| `m_bRenameBackup` | BYTE | **Rename if the file name already exists** | [`cfg.Backup.RenameIfSameNameExists`](../../macro/backup_prop/rename_if_same_name_exists) |
| `m_bBackupSame` | bool | **Save backups to the same folder** | [`cfg.Backup.SaveToSameFolder`](../../macro/backup_prop/save_to_same_folder) |
| `m_szBackupPath[MAX_PATH]` | WCHAR | **Backup folder** | [`cfg.Backup.Folder`](../../macro/backup_prop/folder) |

### Spelling page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_bSpellQuote` | bool | **Quoted lines** | [`cfg.Spell.Quote`](../../macro/spell_prop/quote) |
| `m_bSpellSingleQuotes` | bool | **Strings enclosed in single quotation marks** | [`cfg.Spell.SingleQuotes`](../../macro/spell_prop/singlequotes) |
| `m_bSpellDoubleQuotes` | bool | **Strings enclosed in double quotation marks** | [`cfg.Spell.DoubleQuotes`](../../macro/spell_prop/doublequotes) |
| `m_bSpellComment` | bool | **Comments** | [`cfg.Spell.Comment`](../../macro/spell_prop/comment) |
| `m_bSpellScript` | bool | **Script** | [`cfg.Spell.Script`](../../macro/spell_prop/script) |
| `m_bSpellInTag` | bool | **Tags** | [`cfg.Spell.InTag`](../../macro/spell_prop/intag) |
| `m_bSpellHilite` | bool | **Highlighted text** | [`cfg.Spell.Highlight`](../../macro/spell_prop/highlight) |
| `m_bSpellHyperlink` | bool | **Hyperlinks** | [`cfg.Spell.Hyperlink`](../../macro/spell_prop/hyperlink) |
| `m_bSpellRest` | bool | **Unspecified text** | [`cfg.Spell.Rest`](../../macro/spell_prop/rest) |
| `m_bSpell` | bool | **Check spelling** | [`cfg.Spell.Enabled`](../../macro/spell_prop/enabled) |
| `m_bSpellCamelCase` | bool | **Support camel case** | [`cfg.Spell.CamelCase`](../../macro/spell_prop/camelcase) |

### Print page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_nPrinterMarginTop` | int | Top margin of the paper | - |
| `m_nPrinterMarginBottom` | int | Bottom margin of the paper | - |
| `m_nPrinterMarginLeft` | int | Left margin of the paper | - |
| `m_nLineSpacePrint` | char | **Space between lines** | [`cfg.Print.LineSpace`](../../macro/print_prop/line_space) |
| `m_bWrapPagePrint` | bool | **Wrap by page when printing** | [`cfg.Print.WrapPage`](../../macro/print_prop/wrap_page) |
| `m_nPrinterMarginRight` | int | Right margin of the paper | - |
| `m_bEnableHeader` | bool | Whether the header is printed | - |
| `m_bEnableFooter` | bool | Whether the footer is printed | - |
| `m_bPrintLineNum` | bool | **Print line numbers** | [`cfg.Print.ShowLineNumbers`](../../macro/print_prop/show_line_numbers) |
| `m_bIgnoreColorPrint` | bool | **Ignore colors and underlines** | [`cfg.Print.IgnoreColor`](../../macro/print_prop/ignore_color) |
| `m_bPrintSeparatingLines` | bool | **Draw separating lines** | [`cfg.Print.DrawSeparatingLines`](../../macro/print_prop/draw_separating_lines) |
| `m_szHeader[MAX_HEADER]` | WCHAR | **Header** | [`cfg.Print.Header`](../../macro/print_prop/header) |
| `m_szFooter[MAX_FOOTER]` | WCHAR | **Footer** | [`cfg.Print.Footer`](../../macro/print_prop/footer) |

### Language Server page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_byteLsp` | BYTE | **Enable Language Server Protocol**, **Document Type**, **Show hover tooltip**, **Show completion list** | [`cfg.LanguageServer.Enabled`](../../macro/language_server_prop/enabled), [`cfg.LanguageServer.Type`](../../macro/language_server_prop/type), [`cfg.LanguageServer.ShowTooltip`](../../macro/language_server_prop/show_tooltip), [`cfg.LanguageServer.ShowCompletionList`](../../macro/language_server_prop/show_completion_list) |

### Syntax Check page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_byteValidator` | BYTE | All settings of the page | - |

### Character Check page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_byteCharCheck` | BYTE | All check boxes of the page | [`cfg.FileSave.PromptUnicode`](../../macro/file_save_prop/prompt_unicode) |

### AI Assist page

| Member | Type | Setting | Macro property |
| --- | --- | --- | --- |
| `m_byteAiAssistOutput` | BYTE | **Output length** | - |
| `m_byteAiAssistInput` | BYTE | **Input length** | - |
| `m_byteAiAssistConfPercent` | BYTE | **Confidence level** | - |
| `m_byteAiAssistFlags` | BYTE | **Enable AI-assisted writing** and other options | - |

## Values

The names of the constants are defined in `plugin.h`. If there is no constant, use the number.

| Member | Values |
| --- | --- |
| `m_nWrapMode` | `WRAP_NONE`, `WRAP_BY_CHAR`, `WRAP_BY_WINDOW`, `WRAP_BY_PAPER` |
| `m_byteShowLineNum` | A combination of `LINE_NUM_SHOW` and `LINE_NUM_ZERO_BASE` |
| `m_ptShowScrollBar` | `x` is the horizontal scroll bar, and `y` is the vertical scroll bar. 0: never, 1: only when necessary, 2: always |
| `m_nEncodingRead`, `m_nEncodingNew`, `m_nEncodingWrite` | An encoding. See [Encodings](../const/encoding) |
| `m_nCrLfNew` | 0: CR+LF, 1: CR only, 2: LF only |
| `m_nCrLfWrite` | 0: do not change, 1: CR+LF, 2: CR only, 3: LF only |
| `m_nCheckFileChanged` | `CHECK_FILE_CHANGED_NONE`, `CHECK_FILE_CHANGED_PROMPT`, `CHECK_FILE_CHANGED_AUTO`, `CHECK_FILE_CHANGED_EXCLUSIVE` |
| `m_bytePromptCrLf` | `PROMPT_CRLF_NONE`, `PROMPT_CRLF_PROMPT`, `PROMPT_CRLF_NO_BINARY` |
| `m_byteDetectSV` | One bit for each of the first eight formats in the list of **CSV Formats**. In the default list, 1 is CSV, 2 is TSV, and 4 is the user-defined separator |
| `m_nMaxFindHilite` | The number of **Search colors** minus 1. -1 means that no search color is used |
| `m_byteUntitled` | A combination of `UNTITLED_NAME` and `UNTITLED_NO_SEQ_NUM` |
| `m_byteDeleteSpaceEnd` | `DELETE_SPACE_END_NO`, `DELETE_SPACE_END_YES`, `DELETE_SPACE_END_EXCEPT_CURSOR` |
| `m_bRenameBackup` | A combination of `RENAME_BACKUP_ENABLED`, `RENAME_BACKUP_DATETIME`, `BACKUP_ATTR_HIDDEN`, and `BACKUP_ATTR_READONLY` |
| `m_byteDefHighlight` | `DEF_HIGHLIGHT_NONE`: only user-defined strings, `DEF_HIGHLIGHT_ONLY`: only default keywords, `DEF_HIGHLIGHT_ADD`: both |
| `m_nSpecialSyntax` | `SPECIAL_SYNTAX_NONE`, `SPECIAL_SYNTAX_HTML`, `SPECIAL_SYNTAX_HTML_EMBEDDED`, `SPECIAL_SYNTAX_MARKDOWN` |
| `m_bQuoteType` | A combination of `QUOTE_SINGLE`, `QUOTE_DOUBLE`, and `QUOTE_CONTINUE` |
| `m_wParenPairBits` | One bit for each pair in the list of the page. The lowest bit is the first pair. |
| `m_bRegexIndent` | `REGEX_INDENT_NONE`, `REGEX_INDENT_ALLOW_ALL`, `REGEX_INDENT_NL_ONLY` |
| `m_abUrlChar` | One value for each ASCII character. 0: not in a link, 1: in a link, 2: in a link, but not at its end |
| `m_byteScrollFlags` | A combination of `SCROLL_FLAG_MARKS`, `SCROLL_FLAG_SHOW_MODIFIED`, `SCROLL_FLAG_SHOW_BOOKMARKS`, `SCROLL_FLAG_SHOW_FIND`, `SCROLL_FLAG_SHOW_CARET`, `SCROLL_FLAG_MINIMAP`, `SCROLL_FLAG_SHOW_ENTIRE`, and `SCROLL_FLAG_SHOW_ARROWS` |
| `m_byteScrollFlagsEx` | A combination of `SCROLL_FLAG_EX_SCROLL_2_LINES`, `SCROLL_FLAG_EX_3D_LOOK`, and `SCROLL_FLAG_EX_MINIMAP_HOVER` |
| `m_nPrinterMarginTop` and the other three margins | 1/1000 inch |
| `m_alfScreen`, `m_alfPrint` | One font for each character set. The index is a constant such as `CHARSET_DEFAULT` or `CHARSET_JAPANESE`. |
| `m_byteLsp` | A combination of `LSP_ENABLED`, `LSP_SHOW_TOOLTIP`, `LSP_SHOW_COMPLETION_LIST`, and one constant such as `LSP_TYPE_PYTHON` |
| `m_byteValidator` | A combination of `VALIDATOR_ENABLED`, one constant such as `VALIDATOR_TYPE_JSON`, and one of `VALIDATOR_SHOW_NONE`, `VALIDATOR_SHOW_OPENED`, and `VALIDATOR_SHOW_ON_ERRORS` |
| `m_byteCharCheck` | A combination of `CC_INVALID`, `CC_CHECK_SAVING`, `CC_INVISIBLE`, `CC_CONTROL`, `CC_SURROGATE`, `CC_USER_DEFINED`, and `CC_ACCEPT_USER_DEFINED` |
| `m_byteAiAssistFlags` | A combination of `AI_ASSIST_FLAG_ENABLED`, `AI_ASSIST_FLAG_ONLY_FORCED`, `AI_ASSIST_FLAG_DONT_SHOW_AFTER`, `AI_ASSIST_FLAG_SHOW_CONFIDENT`, and `AI_ASSIST_SET_TEMPERATURE` |
| `m_byteAiAssistConfPercent`, `m_byteAiAssistInput`, `m_byteAiAssistOutput` | 0 means the default value: 70, 3, and 5 |

## See Also

- [Settings of EmEditor (Tutorial)](../tutorial/editor_settings)
- [All Settings of a Configuration](../../macro/config/settings_list)
- [Editor\_GetConfigW](../macro/editor_getconfigw)
- [Editor\_EnumConfig](../macro/editor_enumconfig)
