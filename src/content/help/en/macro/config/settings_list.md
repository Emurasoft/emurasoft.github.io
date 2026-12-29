# All Settings of a Configuration

This page lists the settings of [Configuration Properties](../../dlg/properties/index), with the property that a macro uses for each setting. `cfg` is a [`Config` object](index), for example, `cfg = document.Config;`. After you change a setting, save the configuration with `cfg.Save();`.

A setting that is not on this page has no property.

## Auto Save page

| Setting | Property |
| --- | --- |
| **Auto save** | [`cfg.AutoSave.Enabled`](../auto_save_prop/enabled) |
| **Auto save folder** | [`cfg.AutoSave.Folder`](../auto_save_prop/folder) |
| **Minutes** | [`cfg.AutoSave.Interval`](../auto_save_prop/interval) |
| **Rename if the file name already exists** | [`cfg.AutoSave.RenameIfSameNameExists`](../auto_save_prop/rename_if_same_name_exists) |
| **Save to auto save folder** | [`cfg.AutoSave.SaveToFolder`](../auto_save_prop/save_to_folder) |

## Backup page

| Setting | Property |
| --- | --- |
| **Backup folder** | [`cfg.Backup.Folder`](../backup_prop/folder) |
| **Rename if the file name already exists** | [`cfg.Backup.RenameIfSameNameExists`](../backup_prop/rename_if_same_name_exists) |
| **Save backups to backup folder** | [`cfg.Backup.SaveToFolder`](../backup_prop/save_to_folder) |
| **Save to backup folder if the Recycle Bin is not available** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../backup_prop/save_to_folder_if_recycle_failed) |
| **Save backups to the same folder** | [`cfg.Backup.SaveToSameFolder`](../backup_prop/save_to_same_folder) |
| **Use Recycle Bin for backup** | [`cfg.Backup.UseRecycleBin`](../backup_prop/use_recycle_bin) |

## Display page

| Setting | Property |
| --- | --- |
| **Character spacing** | [`cfg.Display.CharacterSpace`](../display_prop/character_space) |
| **Line spacing** | [`cfg.Display.LineSpace`](../display_prop/line_space) |
| **Quote marks** | [`cfg.Display.QuoteMarks`](../display_prop/quote_marks) |
| **Search colors** | [`cfg.Display.SearchColors`](../display_prop/search_colors) |

## New File Details dialog box

| Setting | Property |
| --- | --- |
| **Encoding** | [`cfg.FileNew.Encoding`](../file_new_prop/encoding) |
| **Initial Folder** | [`cfg.FileNew.InitialFolder`](../file_new_prop/initial_folder) |
| **Newline character** | [`cfg.FileNew.ReturnMethod`](../file_new_prop/return_method) |
| **Set initial folder** | [`cfg.FileNew.SetInitialFolder`](../file_new_prop/set_initial_folder) |
| **Template file** | [`cfg.FileNew.TemplateFile`](../file_new_prop/template_file) |
| **Add a Unicode signature (BOM)** | [`cfg.FileNew.UnicodeSignature`](../file_new_prop/unicode_signature) |
| **Use template** | [`cfg.FileNew.UseTemplate`](../file_new_prop/use_template) |

## File page

| Setting | Property |
| --- | --- |
| **Changed by another program** | [`cfg.File.CheckFileChanged`](../file_prop/check_file_changed) |
| **Detect all** | [`cfg.File.DetectAll`](../file_prop/detect_all) |
| **Detect HTML/XML charset** | [`cfg.File.DetectCharset`](../file_prop/detect_charset) |
| **CSV files to detect** (1) | [`cfg.File.DetectCSV`](../file_prop/detect_csv) |
| **CSV files to detect** (2) | [`cfg.File.DetectTSV`](../file_prop/detect_tsv) |
| **CSV files to detect** (3) | [`cfg.File.DetectDSV`](../file_prop/detect_dsv) |
| **Detect Unicode signature (BOM)** | [`cfg.File.DetectUnicodeSignature`](../file_prop/detect_unicode_signature) |
| **Detect UTF-8** | [`cfg.File.DetectUTF8`](../file_prop/detect_utf8) |
| **Opening encoding** | [`cfg.File.Encoding`](../file_prop/encoding) |
| **Without the full path if not active** | [`cfg.File.NoFullPathIfNotActive`](../file_prop/no_full_path_if_not_active) |
| **Notepad-compatible diary** | [`cfg.File.NotepadDiary`](../file_prop/notepad_diary) |
| **Prompt about inconsistent newline characters** | [`cfg.File.PromptInconsistentReturns`](../file_prop/prompt_inconsistent_returns) |
| **Prompt if an invalid character is found** | [`cfg.File.PromptInvalid`](../file_prop/prompt_invalid) |
| **Prompt if a null character is found** | [`cfg.File.PromptNull`](../file_prop/prompt_null) |
| **Show the file name with the full path** | [`cfg.File.ShowFullPath`](../file_prop/show_full_path) |
| **Default extension** | [`cfg.FileSave.DefaultExtension`](../file_save_prop/default_extension) |

## Save Details dialog box

| Setting | Property |
| --- | --- |
| **Always enable saving** | [`cfg.FileSave.AlwaysEnabled`](../file_save_prop/always_enabled) |
| **Delete empty files when saving** | [`cfg.FileSave.DeleteEmpty`](../file_save_prop/delete_empty) |
| **Delete spaces at end of lines** | [`cfg.FileSave.DeleteSpacesAtEnd`](../file_save_prop/delete_spaces_at_end) |
| **Encoding** | [`cfg.FileSave.Encoding`](../file_save_prop/encoding) |
| **Insert Newline characters when saving** | [`cfg.FileSave.InsertReturns`](../file_save_prop/insert_returns) |
| **Automatically name Untitled document** | [`cfg.FileSave.NameUntitled`](../file_save_prop/name_untitled) |
| **Use Named Entity Reference** | [`cfg.FileSave.NamedEntity`](../file_save_prop/named_entity) |
| **Save Unicode as HTML/XML character reference** | [`cfg.FileSave.NumericEntity`](../file_save_prop/numeric_entity) |
| **Prompt before deleting the old file when renaming** | [`cfg.FileSave.PromptRename`](../file_save_prop/prompt_rename) |
| **Prompt when saving Unicode as ANSI** | [`cfg.FileSave.PromptUnicode`](../file_save_prop/prompt_unicode) |
| **Newline character** | [`cfg.FileSave.ReturnMethod`](../file_save_prop/return_method) |
| **Save Tabs as Spaces** | [`cfg.FileSave.TabsAsSpaces`](../file_save_prop/tabs_as_spaces) |
| **Add a Unicode signature (BOM)** | [`cfg.FileSave.UnicodeSignature`](../file_save_prop/unicode_signature) |

## Customize Font dialog box

| Setting | Property |
| --- | --- |
| **Use display font as printer font** | [`cfg.Font.SameFontPrint`](../font_prop/same_font_print) |
| **Include default printer fonts in the lists below** | [`cfg.Font.UsePrinterFont`](../font_prop/use_printer_font) |

## General page

| Setting | Property |
| --- | --- |
| **Allow inserting control characters** | [`cfg.General.AllowControlCharacter`](../general_prop/allow_control_character) |
| **Display line and column numbers as** | [`cfg.General.LineColumnMode`](../general_prop/line_column_mode) |
| **Show zero-based line/column numbers** | [`cfg.General.LineNumbersZeroBase`](../general_prop/line_numbers_zero_base) |
| **Normal line margin** | [`cfg.General.MarginNormal`](../general_prop/margin_normal) |
| **Quoted line margin** | [`cfg.General.MarginQuote`](../general_prop/margin_quote) |
| **No space at the left edge of the window** | [`cfg.General.NoSpaceEdge`](../general_prop/no_space_edge) |
| **Run input method editor** | [`cfg.General.OpenIME`](../general_prop/open_ime) |
| **Always paste as the system default encoding** | [`cfg.General.PasteAnsi`](../general_prop/paste_ansi) |
| **Preserve newline characters on the clipboard** | [`cfg.General.PreserveReturnsClipboard`](../general_prop/preserve_returns_clipboard) |
| **Quote character** | [`cfg.General.QuoteCharacter`](../general_prop/quote_character) |
| **Show line numbers** | [`cfg.General.ShowLineNumbers`](../general_prop/show_line_numbers) |
| **Show page numbers** | [`cfg.General.ShowPage`](../general_prop/show_page) |
| **Show ruler** | [`cfg.General.ShowRuler`](../general_prop/show_ruler) |
| **Enable virtual space** | [`cfg.General.VirtualSpace`](../general_prop/virtual_space) |
| **Wrap by** | [`cfg.General.WrapMode`](../general_prop/wrap_mode) |

## Highlight (1) page

| Setting | Property |
| --- | --- |
| **Enable keyword highlight** | [`cfg.Highlight.Enabled`](../highlight_prop/enabled) |
| **Begin tag** | [`cfg.Highlight.TagBegin`](../highlight_prop/tag_begin) |
| **End tag** | [`cfg.Highlight.TagEnd`](../highlight_prop/tag_end) |

## Highlight (2) page

| Setting | Property |
| --- | --- |
| **Auto-complete brackets/quotation marks** | [`cfg.Highlight.AutoCompleteBrackets`](../highlight_prop/auto_complete_brackets) |
| **Comments** - **Begin** | [`cfg.Highlight.CommentBegin`](../highlight_prop/comment_begin) |
| **Comments** - **End** | [`cfg.Highlight.CommentEnd`](../highlight_prop/comment_end) |
| **Strings enclosed in quotation marks** - **Escape character** | [`cfg.Highlight.EscapeCharacter`](../highlight_prop/escape_character) |
| **Highlight matching brackets** | [`cfg.Highlight.HighlightMatchingBrackets`](../highlight_prop/highlight_matching_brackets) |
| **Highlight matching tag** | [`cfg.Highlight.HighlightMatchingTag`](../highlight_prop/highlight_matching_tag) |
| **Comments** - **Line comment** (1) | [`cfg.Highlight.LineComment1`](../highlight_prop/line_comment1) |
| **Comments** - **Line comment** (2) | [`cfg.Highlight.LineComment2`](../highlight_prop/line_comment2) |
| **Strings enclosed in quotation marks** - **Continue to the next line** | [`cfg.Highlight.QuoteContinue`](../highlight_prop/quote_continue) |
| **Strings enclosed in quotation marks** - **Double quotation marks** | [`cfg.Highlight.QuoteDouble`](../highlight_prop/quote_double) |
| **Strings enclosed in quotation marks** - **Single quotation marks** | [`cfg.Highlight.QuoteSingle`](../highlight_prop/quote_single) |
| **Script** - **Begin** | [`cfg.Highlight.ScriptBegin`](../highlight_prop/script_begin) |
| **Script** - **End** | [`cfg.Highlight.ScriptEnd`](../highlight_prop/script_end) |
| **Special syntax** | [`cfg.Highlight.SpecialSyntax`](../highlight_prop/special_syntax) |

## Link page

| Setting | Property |
| --- | --- |
| **Active String** - **HTML character reference** | [`cfg.Highlight.HighlightCharRef`](../highlight_prop/highlight_char_ref) |
| **URIs and mail addresses can include full-width Unicode characters** | [`cfg.Link.DBCharURL`](../link_prop/dbc_har_url) |
| **Enable double-clicking only** | [`cfg.Link.DoubleClickOnly`](../link_prop/double_click_only) |
| **URIs and mail addresses can include half-width Unicode characters** | [`cfg.Link.KanaURL`](../link_prop/kana_url) |
| **Recognize these characters** | [`cfg.Link.URLCharacters`](../link_prop/url_characters) |
| **Characters not allowed at end** | [`cfg.Link.URLCharactersNotEnd`](../link_prop/url_characters_not_end) |

## Tab/Indent dialog box

| Setting | Property |
| --- | --- |
| **Enable auto indent** | [`cfg.Indent.AutoIndent`](../indent_prop/auto_indent) |
| **Begin indent** | [`cfg.Indent.Begin`](../indent_prop/begin) |
| **End indent** | [`cfg.Indent.End`](../indent_prop/end) |
| **End of statement** | [`cfg.Indent.EndOfStatement`](../indent_prop/end_of_statement) |
| **Ignore after (regular expression)** | [`cfg.Indent.IgnoreAfter`](../indent_prop/ignore_after) |
| **Indent columns** | [`cfg.Indent.IndentColumns`](../indent_prop/indent_columns) |
| **Insert spaces for tabs** | [`cfg.Indent.InsertSpaces`](../indent_prop/insert_spaces) |
| **Use regular expressions** | [`cfg.Indent.RegExp`](../indent_prop/reg_exp) |
| **Tab columns** | [`cfg.Indent.TabColumns`](../indent_prop/tab_columns) |
| **Wrap indent** | [`cfg.Indent.WrapIndent`](../indent_prop/wrap_indent) |

## Language Server page

| Setting | Property |
| --- | --- |
| **Enable Language Server Protocol** | [`cfg.LanguageServer.Enabled`](../language_server_prop/enabled) |
| **Show completion list** | [`cfg.LanguageServer.ShowCompletionList`](../language_server_prop/show_completion_list) |
| **Show hover tooltip** | [`cfg.LanguageServer.ShowTooltip`](../language_server_prop/show_tooltip) |
| **Document Type** | [`cfg.LanguageServer.Type`](../language_server_prop/type) |

## Marks page

| Setting | Property |
| --- | --- |
| **Show CR and LF with different marks** | [`cfg.Mark.CrLfDifferent`](../mark_prop/cr_lf_different) |
| **Show control characters** | [`cfg.Mark.ShowControlCharacters`](../mark_prop/show_control_characters) |
| **Show wide spaces** | [`cfg.Mark.ShowDBSpaces`](../mark_prop/show_db_spaces) |
| **Show end of file** | [`cfg.Mark.ShowEOF`](../mark_prop/show_eof) |
| **Show indent guides** | [`cfg.Mark.ShowIndentGuides`](../mark_prop/show_indent_guides) |
| **Show newline characters** | [`cfg.Mark.ShowReturns`](../mark_prop/show_returns) |
| **Show spaces** | [`cfg.Mark.ShowSpaces`](../mark_prop/show_spaces) |
| **Show tabs** | [`cfg.Mark.ShowTabs`](../mark_prop/show_tabs) |
| **Show user-defined guides** | [`cfg.Mark.ShowUserDefinedGuides`](../mark_prop/show_user_defined_guides) |

## No Wrap page

| Setting | Property |
| --- | --- |
| **Enable no-wrap words** | [`cfg.NoWrap.Enabled`](../no_wrap_prop/enabled) |

## Print page

| Setting | Property |
| --- | --- |
| **Draw separating lines** | [`cfg.Print.DrawSeparatingLines`](../print_prop/draw_separating_lines) |
| **Footer** | [`cfg.Print.Footer`](../print_prop/footer) |
| **Header** | [`cfg.Print.Header`](../print_prop/header) |
| **Ignore colors and underlines** | [`cfg.Print.IgnoreColor`](../print_prop/ignore_color) |
| **Space between lines** | [`cfg.Print.LineSpace`](../print_prop/line_space) |
| **Print line numbers** | [`cfg.Print.ShowLineNumbers`](../print_prop/show_line_numbers) |
| **Wrap by page when printing** | [`cfg.Print.WrapPage`](../print_prop/wrap_page) |

## Scroll page

| Setting | Property |
| --- | --- |
| **Double line scroll** | [`cfg.Scroll.DoubleLineScroll`](../scroll_prop/double_line_scroll) |
| **Faster cursor movement** | [`cfg.Scroll.FastCursorMove`](../scroll_prop/fast_cursor_move) |
| **Scroll half page** | [`cfg.Scroll.HalfPage`](../scroll_prop/half_page) |
| **Horizontal scroll bar** | [`cfg.Scroll.HorizontalBar`](../scroll_prop/horizontal_bar) |
| **Horizontal Grid** | [`cfg.Scroll.HorizontalGrid`](../scroll_prop/horizontal_grid) |
| **Horizontal line** | [`cfg.Scroll.HorizontalLine`](../scroll_prop/horizontal_line) |
| **Always enable one page horizontal scroll** | [`cfg.Scroll.HorizontalPage`](../scroll_prop/horizontal_page) |
| **Move cursor by scrolling** | [`cfg.Scroll.MoveCursorScroll`](../scroll_prop/move_cursor_scroll) |
| **Show scroll bars only in active pane** | [`cfg.Scroll.ShowOnlyActive`](../scroll_prop/show_only_active) |
| **Smooth scroll** | [`cfg.Scroll.Smooth`](../scroll_prop/smooth) |
| **Speed** | [`cfg.Scroll.SmoothSpeed`](../scroll_prop/smooth_speed) |
| **Vertical scroll bar** | [`cfg.Scroll.VerticalBar`](../scroll_prop/vertical_bar) |
| **Vertical line** | [`cfg.Scroll.VerticalLine`](../scroll_prop/vertical_line) |
| **Always enable one page vertical scroll** | [`cfg.Scroll.VerticalPage`](../scroll_prop/vertical_page) |

## Spelling page

| Setting | Property |
| --- | --- |
| **Support camel case** | [`cfg.Spell.CamelCase`](../spell_prop/camelcase) |
| **Comments** | [`cfg.Spell.Comment`](../spell_prop/comment) |
| **Strings enclosed in double quotation marks** | [`cfg.Spell.DoubleQuotes`](../spell_prop/doublequotes) |
| **Check spelling** | [`cfg.Spell.Enabled`](../spell_prop/enabled) |
| **Highlighted text** | [`cfg.Spell.Highlight`](../spell_prop/highlight) |
| **Hyperlinks** | [`cfg.Spell.Hyperlink`](../spell_prop/hyperlink) |
| **Tags** | [`cfg.Spell.InTag`](../spell_prop/intag) |
| **Quoted lines** | [`cfg.Spell.Quote`](../spell_prop/quote) |
| **Unspecified text** | [`cfg.Spell.Rest`](../spell_prop/rest) |
| **Script** | [`cfg.Spell.Script`](../spell_prop/script) |
| **Strings enclosed in single quotation marks** | [`cfg.Spell.SingleQuotes`](../spell_prop/singlequotes) |

## Wrap page

| Setting | Property |
| --- | --- |
| **Wrap these characters** | [`cfg.Wrap.Kinsoku`](../wrap_prop/kinsoku) |
| **Not allowed at line start** | [`cfg.Wrap.KinsokuBegin`](../wrap_prop/kinsoku_begin) |
| **Not allowed at line end** | [`cfg.Wrap.KinsokuEnd`](../wrap_prop/kinsoku_end) |
| **Word wrap** | [`cfg.Wrap.WordWrap`](../wrap_prop/word_wrap) |
| **Enable word wrap after marks** | [`cfg.Wrap.WordWrapAfterMarks`](../wrap_prop/word_wrap_after_marks) |

## Lists

These properties are collections. Each has an item for each color, font, word, or shortcut key.

| List | Property |
| --- | --- |
| Colors | [`cfg.Display.ColorList`](../display_prop/color_list) |
| Colors of the searched strings | [`cfg.Display.SearchList`](../display_prop/search_list) |
| Fonts on the screen | [`cfg.Font.DisplayList`](../font_prop/display_list) |
| Fonts for printing | [`cfg.Font.PrintList`](../font_prop/print_list) |
| Highlighted words | [`cfg.Highlight.List`](../highlight_prop/list) |
| Shortcut keys | [`cfg.Keyboard.List`](../keyboard_prop/list) |
| Words that are not divided at the end of a line | [`cfg.NoWrap.List`](../no_wrap_prop/list) |

## See Also

- [Read and Change Settings (Tutorial)](../tutorial/tutorial_settings)
