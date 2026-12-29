# 配置的所有设置

本页列出[配置属性](../../dlg/properties/index)中的设置，以及宏用于各项设置的属性。`cfg` 是 [`Config` 对象](index)，例如 `cfg = document.Config;`。更改设置后，请使用 `cfg.Save();` 保存配置。

未在本页列出的设置没有对应的属性。

## “自动保存”页面

| 设置 | 属性 |
| --- | --- |
| **自动保存间隔** | [`cfg.AutoSave.Enabled`](../auto_save_prop/enabled) |
| **自动保存文件夹** | [`cfg.AutoSave.Folder`](../auto_save_prop/folder) |
| **分钟** | [`cfg.AutoSave.Interval`](../auto_save_prop/interval) |
| **如果文件名已存在，重命名文件** | [`cfg.AutoSave.RenameIfSameNameExists`](../auto_save_prop/rename_if_same_name_exists) |
| **保存到自动保存文件夹** | [`cfg.AutoSave.SaveToFolder`](../auto_save_prop/save_to_folder) |

## “备份”页面

| 设置 | 属性 |
| --- | --- |
| **备份文件夹** | [`cfg.Backup.Folder`](../backup_prop/folder) |
| **如果文件名已存在，重命名文件** | [`cfg.Backup.RenameIfSameNameExists`](../backup_prop/rename_if_same_name_exists) |
| **保存备份文件到备份文件夹** | [`cfg.Backup.SaveToFolder`](../backup_prop/save_to_folder) |
| **如果回收站不可用，则保存到备份文件夹** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../backup_prop/save_to_folder_if_recycle_failed) |
| **保存备份文件到源文件所在文件夹** | [`cfg.Backup.SaveToSameFolder`](../backup_prop/save_to_same_folder) |
| **使用回收站进行备份** | [`cfg.Backup.UseRecycleBin`](../backup_prop/use_recycle_bin) |

## “显示”页面

| 设置 | 属性 |
| --- | --- |
| **字符间距** | [`cfg.Display.CharacterSpace`](../display_prop/character_space) |
| **行间距** | [`cfg.Display.LineSpace`](../display_prop/line_space) |
| **引用标记** | [`cfg.Display.QuoteMarks`](../display_prop/quote_marks) |
| **搜索高亮** | [`cfg.Display.SearchColors`](../display_prop/search_colors) |

## “新建文件详细信息”对话框

| 设置 | 属性 |
| --- | --- |
| **编码** | [`cfg.FileNew.Encoding`](../file_new_prop/encoding) |
| **初始文件夹** | [`cfg.FileNew.InitialFolder`](../file_new_prop/initial_folder) |
| **换行符** | [`cfg.FileNew.ReturnMethod`](../file_new_prop/return_method) |
| **设置初始文件夹** | [`cfg.FileNew.SetInitialFolder`](../file_new_prop/set_initial_folder) |
| **模板文件** | [`cfg.FileNew.TemplateFile`](../file_new_prop/template_file) |
| **添加 Unicode 签名(BOM)** | [`cfg.FileNew.UnicodeSignature`](../file_new_prop/unicode_signature) |
| **使用模板** | [`cfg.FileNew.UseTemplate`](../file_new_prop/use_template) |

## “文件”页面

| 设置 | 属性 |
| --- | --- |
| **被其他程序更改时** | [`cfg.File.CheckFileChanged`](../file_prop/check_file_changed) |
| **全部检测** | [`cfg.File.DetectAll`](../file_prop/detect_all) |
| **检测 HTML/XML 字符集** | [`cfg.File.DetectCharset`](../file_prop/detect_charset) |
| **要检测的 CSV 文件** (1) | [`cfg.File.DetectCSV`](../file_prop/detect_csv) |
| **要检测的 CSV 文件** (2) | [`cfg.File.DetectTSV`](../file_prop/detect_tsv) |
| **要检测的 CSV 文件** (3) | [`cfg.File.DetectDSV`](../file_prop/detect_dsv) |
| **检测 Unicode 签名(BOM)** | [`cfg.File.DetectUnicodeSignature`](../file_prop/detect_unicode_signature) |
| **检测 UTF-8** | [`cfg.File.DetectUTF8`](../file_prop/detect_utf8) |
| **文件打开时的编码** | [`cfg.File.Encoding`](../file_prop/encoding) |
| **失去焦点时不显示完整路径** | [`cfg.File.NoFullPathIfNotActive`](../file_prop/no_full_path_if_not_active) |
| **创建与记事本兼容的日志文件** | [`cfg.File.NotepadDiary`](../file_prop/notepad_diary) |
| **换行符不一致时进行提示** | [`cfg.File.PromptInconsistentReturns`](../file_prop/prompt_inconsistent_returns) |
| **如果发现无效字符时进行提示** | [`cfg.File.PromptInvalid`](../file_prop/prompt_invalid) |
| **如果发现空字符时进行提示** | [`cfg.File.PromptNull`](../file_prop/prompt_null) |
| **显示包含完整路径的文件名** | [`cfg.File.ShowFullPath`](../file_prop/show_full_path) |
| **默认扩展名** | [`cfg.FileSave.DefaultExtension`](../file_save_prop/default_extension) |

## “保存详细信息”对话框

| 设置 | 属性 |
| --- | --- |
| **总是启用保存(即使文件未被修改)** | [`cfg.FileSave.AlwaysEnabled`](../file_save_prop/always_enabled) |
| **保存时删除空文件** | [`cfg.FileSave.DeleteEmpty`](../file_save_prop/delete_empty) |
| **删除行末空格** | [`cfg.FileSave.DeleteSpacesAtEnd`](../file_save_prop/delete_spaces_at_end) |
| **编码** | [`cfg.FileSave.Encoding`](../file_save_prop/encoding) |
| **保存时插入换行符** | [`cfg.FileSave.InsertReturns`](../file_save_prop/insert_returns) |
| **自动为无标题文档命名** | [`cfg.FileSave.NameUntitled`](../file_save_prop/name_untitled) |
| **使用命名实体引用** | [`cfg.FileSave.NamedEntity`](../file_save_prop/named_entity) |
| **把 Unicode 保存为 HTML/XML 字符引用** | [`cfg.FileSave.NumericEntity`](../file_save_prop/numeric_entity) |
| **更名时在删除旧文件前提示** | [`cfg.FileSave.PromptRename`](../file_save_prop/prompt_rename) |
| **当保存 Unicode 为 ANSI 时进行提示** | [`cfg.FileSave.PromptUnicode`](../file_save_prop/prompt_unicode) |
| **换行符** | [`cfg.FileSave.ReturnMethod`](../file_save_prop/return_method) |
| **把 Tab 保存为空格** | [`cfg.FileSave.TabsAsSpaces`](../file_save_prop/tabs_as_spaces) |
| **添加一个 Unicode 签名(BOM)** | [`cfg.FileSave.UnicodeSignature`](../file_save_prop/unicode_signature) |

## “自定义字体”对话框

| 设置 | 属性 |
| --- | --- |
| **将显示字体作为打印机字体** | [`cfg.Font.SameFontPrint`](../font_prop/same_font_print) |
| **在下方的列表中包含默认的打印机字体** | [`cfg.Font.UsePrinterFont`](../font_prop/use_printer_font) |

## “常规”页面

| 设置 | 属性 |
| --- | --- |
| **允许插入控制字符** | [`cfg.General.AllowControlCharacter`](../general_prop/allow_control_character) |
| **行列显示** | [`cfg.General.LineColumnMode`](../general_prop/line_column_mode) |
| **显示从0开始的行/列号** | [`cfg.General.LineNumbersZeroBase`](../general_prop/line_numbers_zero_base) |
| **标准行边距** | [`cfg.General.MarginNormal`](../general_prop/margin_normal) |
| **引用行边距** | [`cfg.General.MarginQuote`](../general_prop/margin_quote) |
| **窗口左边缘不留空白** | [`cfg.General.NoSpaceEdge`](../general_prop/no_space_edge) |
| **运行输入法编辑器** | [`cfg.General.OpenIME`](../general_prop/open_ime) |
| **总是粘贴为系统默认编码** | [`cfg.General.PasteAnsi`](../general_prop/paste_ansi) |
| **在剪贴板保留换行符(CR/LF)** | [`cfg.General.PreserveReturnsClipboard`](../general_prop/preserve_returns_clipboard) |
| **引用字符** | [`cfg.General.QuoteCharacter`](../general_prop/quote_character) |
| **显示行号** | [`cfg.General.ShowLineNumbers`](../general_prop/show_line_numbers) |
| **显示页码** | [`cfg.General.ShowPage`](../general_prop/show_page) |
| **显示标尺** | [`cfg.General.ShowRuler`](../general_prop/show_ruler) |
| **启用虚空格** | [`cfg.General.VirtualSpace`](../general_prop/virtual_space) |
| **自动换行** | [`cfg.General.WrapMode`](../general_prop/wrap_mode) |

## “高亮（1）”页面

| 设置 | 属性 |
| --- | --- |
| **启用关键词高亮** | [`cfg.Highlight.Enabled`](../highlight_prop/enabled) |
| **开始标签** | [`cfg.Highlight.TagBegin`](../highlight_prop/tag_begin) |
| **结束标签** | [`cfg.Highlight.TagEnd`](../highlight_prop/tag_end) |

## “高亮（2）”页面

| 设置 | 属性 |
| --- | --- |
| **自动完成括号/引号** | [`cfg.Highlight.AutoCompleteBrackets`](../highlight_prop/auto_complete_brackets) |
| **注释** - **开始** | [`cfg.Highlight.CommentBegin`](../highlight_prop/comment_begin) |
| **注释** - **结束** | [`cfg.Highlight.CommentEnd`](../highlight_prop/comment_end) |
| **引号内的字符串** - **转义字符** | [`cfg.Highlight.EscapeCharacter`](../highlight_prop/escape_character) |
| **高亮配对括号** | [`cfg.Highlight.HighlightMatchingBrackets`](../highlight_prop/highlight_matching_brackets) |
| **高亮配对标签** | [`cfg.Highlight.HighlightMatchingTag`](../highlight_prop/highlight_matching_tag) |
| **注释** - **行注释** (1) | [`cfg.Highlight.LineComment1`](../highlight_prop/line_comment1) |
| **注释** - **行注释** (2) | [`cfg.Highlight.LineComment2`](../highlight_prop/line_comment2) |
| **引号内的字符串** - **延续到下一行** | [`cfg.Highlight.QuoteContinue`](../highlight_prop/quote_continue) |
| **引号内的字符串** - **双引号** | [`cfg.Highlight.QuoteDouble`](../highlight_prop/quote_double) |
| **引号内的字符串** - **单引号** | [`cfg.Highlight.QuoteSingle`](../highlight_prop/quote_single) |
| **脚本** - **开始** | [`cfg.Highlight.ScriptBegin`](../highlight_prop/script_begin) |
| **脚本** - **结束** | [`cfg.Highlight.ScriptEnd`](../highlight_prop/script_end) |
| **特殊语法** | [`cfg.Highlight.SpecialSyntax`](../highlight_prop/special_syntax) |

## “链接”页面

| 设置 | 属性 |
| --- | --- |
| **活动字符串** - **HTML 字符引用** | [`cfg.Highlight.HighlightCharRef`](../highlight_prop/highlight_char_ref) |
| **URI 以及电邮地址可以包括全角 Unicode 字符** | [`cfg.Link.DBCharURL`](../link_prop/dbc_har_url) |
| **仅允许双击** | [`cfg.Link.DoubleClickOnly`](../link_prop/double_click_only) |
| **URI 以及电邮地址可以包括半角 Unicode 字符** | [`cfg.Link.KanaURL`](../link_prop/kana_url) |
| **识别这些字符** | [`cfg.Link.URLCharacters`](../link_prop/url_characters) |
| **末尾不允许的字符** | [`cfg.Link.URLCharactersNotEnd`](../link_prop/url_characters_not_end) |

## “制表符/缩进”对话框

| 设置 | 属性 |
| --- | --- |
| **启用自动缩进** | [`cfg.Indent.AutoIndent`](../indent_prop/auto_indent) |
| **开始缩进** | [`cfg.Indent.Begin`](../indent_prop/begin) |
| **结束缩进** | [`cfg.Indent.End`](../indent_prop/end) |
| **语句结束** | [`cfg.Indent.EndOfStatement`](../indent_prop/end_of_statement) |
| **忽略正则表达式之后的内容** | [`cfg.Indent.IgnoreAfter`](../indent_prop/ignore_after) |
| **缩进间距** | [`cfg.Indent.IndentColumns`](../indent_prop/indent_columns) |
| **插入空格代替制表符** | [`cfg.Indent.InsertSpaces`](../indent_prop/insert_spaces) |
| **使用正则表达式** | [`cfg.Indent.RegExp`](../indent_prop/reg_exp) |
| **Tab 间距** | [`cfg.Indent.TabColumns`](../indent_prop/tab_columns) |
| **换行缩进** | [`cfg.Indent.WrapIndent`](../indent_prop/wrap_indent) |

## “语言服务器”页面

| 设置 | 属性 |
| --- | --- |
| **启用语言服务器协议** | [`cfg.LanguageServer.Enabled`](../language_server_prop/enabled) |
| **显示完成列表** | [`cfg.LanguageServer.ShowCompletionList`](../language_server_prop/show_completion_list) |
| **显示悬停工具提示** | [`cfg.LanguageServer.ShowTooltip`](../language_server_prop/show_tooltip) |
| **文档类型** | [`cfg.LanguageServer.Type`](../language_server_prop/type) |

## “段落标记”页面

| 设置 | 属性 |
| --- | --- |
| **用不同的标记显示 CR 和 LF** | [`cfg.Mark.CrLfDifferent`](../mark_prop/cr_lf_different) |
| **显示控制字符** | [`cfg.Mark.ShowControlCharacters`](../mark_prop/show_control_characters) |
| **显示全角空格** | [`cfg.Mark.ShowDBSpaces`](../mark_prop/show_db_spaces) |
| **显示文件结束标记** | [`cfg.Mark.ShowEOF`](../mark_prop/show_eof) |
| **显示缩进线** | [`cfg.Mark.ShowIndentGuides`](../mark_prop/show_indent_guides) |
| **显示换行符** | [`cfg.Mark.ShowReturns`](../mark_prop/show_returns) |
| **显示空格** | [`cfg.Mark.ShowSpaces`](../mark_prop/show_spaces) |
| **显示制表符** | [`cfg.Mark.ShowTabs`](../mark_prop/show_tabs) |
| **显示用户自定义参考线** | [`cfg.Mark.ShowUserDefinedGuides`](../mark_prop/show_user_defined_guides) |

## “不换行”页面

| 设置 | 属性 |
| --- | --- |
| **启用单词不断行** | [`cfg.NoWrap.Enabled`](../no_wrap_prop/enabled) |

## “打印”页面

| 设置 | 属性 |
| --- | --- |
| **绘制分隔线** | [`cfg.Print.DrawSeparatingLines`](../print_prop/draw_separating_lines) |
| **页脚** | [`cfg.Print.Footer`](../print_prop/footer) |
| **页眉** | [`cfg.Print.Header`](../print_prop/header) |
| **忽略颜色与下划线** | [`cfg.Print.IgnoreColor`](../print_prop/ignore_color) |
| **行间距** | [`cfg.Print.LineSpace`](../print_prop/line_space) |
| **打印行号** | [`cfg.Print.ShowLineNumbers`](../print_prop/show_line_numbers) |
| **打印时按页面换行** | [`cfg.Print.WrapPage`](../print_prop/wrap_page) |

## “滚动”页面

| 设置 | 属性 |
| --- | --- |
| **每次滚动两行** | [`cfg.Scroll.DoubleLineScroll`](../scroll_prop/double_line_scroll) |
| **加快移动光标** | [`cfg.Scroll.FastCursorMove`](../scroll_prop/fast_cursor_move) |
| **滚动半页** | [`cfg.Scroll.HalfPage`](../scroll_prop/half_page) |
| **水平滚动条** | [`cfg.Scroll.HorizontalBar`](../scroll_prop/horizontal_bar) |
| **水平格线** | [`cfg.Scroll.HorizontalGrid`](../scroll_prop/horizontal_grid) |
| **水平线** | [`cfg.Scroll.HorizontalLine`](../scroll_prop/horizontal_line) |
| **总是启用1页水平滚动** | [`cfg.Scroll.HorizontalPage`](../scroll_prop/horizontal_page) |
| **通过滚动位置移动光标** | [`cfg.Scroll.MoveCursorScroll`](../scroll_prop/move_cursor_scroll) |
| **只在活动窗格中显示滚动条** | [`cfg.Scroll.ShowOnlyActive`](../scroll_prop/show_only_active) |
| **平滑滚动** | [`cfg.Scroll.Smooth`](../scroll_prop/smooth) |
| **速度** | [`cfg.Scroll.SmoothSpeed`](../scroll_prop/smooth_speed) |
| **垂直滚动条** | [`cfg.Scroll.VerticalBar`](../scroll_prop/vertical_bar) |
| **垂直线** | [`cfg.Scroll.VerticalLine`](../scroll_prop/vertical_line) |
| **总是启用1页垂直滚动** | [`cfg.Scroll.VerticalPage`](../scroll_prop/vertical_page) |

## “拼写检查”页面

| 设置 | 属性 |
| --- | --- |
| **支持驼峰式大小写** | [`cfg.Spell.CamelCase`](../spell_prop/camelcase) |
| **注释** | [`cfg.Spell.Comment`](../spell_prop/comment) |
| **双引号内的字符串** | [`cfg.Spell.DoubleQuotes`](../spell_prop/doublequotes) |
| **进行拼写检查** | [`cfg.Spell.Enabled`](../spell_prop/enabled) |
| **已高亮的文本** | [`cfg.Spell.Highlight`](../spell_prop/highlight) |
| **超链接** | [`cfg.Spell.Hyperlink`](../spell_prop/hyperlink) |
| **标签** | [`cfg.Spell.InTag`](../spell_prop/intag) |
| **引用行** | [`cfg.Spell.Quote`](../spell_prop/quote) |
| **未指定的文本** | [`cfg.Spell.Rest`](../spell_prop/rest) |
| **脚本** | [`cfg.Spell.Script`](../spell_prop/script) |
| **单引号内的字符串** | [`cfg.Spell.SingleQuotes`](../spell_prop/singlequotes) |

## “换行”页面

| 设置 | 属性 |
| --- | --- |
| **换行时遵守以下符号限制** | [`cfg.Wrap.Kinsoku`](../wrap_prop/kinsoku) |
| **行首不允许的符号** | [`cfg.Wrap.KinsokuBegin`](../wrap_prop/kinsoku_begin) |
| **行末不允许的符号** | [`cfg.Wrap.KinsokuEnd`](../wrap_prop/kinsoku_end) |
| **启用单词断行** | [`cfg.Wrap.WordWrap`](../wrap_prop/word_wrap) |
| **启用符号后的单词断行** | [`cfg.Wrap.WordWrapAfterMarks`](../wrap_prop/word_wrap_after_marks) |

## 列表

以下属性是集合。每种颜色、字体、单词或快捷键在集合中都有一个项目。

| 列表 | 属性 |
| --- | --- |
| 颜色 | [`cfg.Display.ColorList`](../display_prop/color_list) |
| 搜索字符串的颜色 | [`cfg.Display.SearchList`](../display_prop/search_list) |
| 屏幕上的字体 | [`cfg.Font.DisplayList`](../font_prop/display_list) |
| 用于打印的字体 | [`cfg.Font.PrintList`](../font_prop/print_list) |
| 高亮显示的单词 | [`cfg.Highlight.List`](../highlight_prop/list) |
| 快捷键 | [`cfg.Keyboard.List`](../keyboard_prop/list) |
| 不在行末断开的单词 | [`cfg.NoWrap.List`](../no_wrap_prop/list) |

## 另请参阅

- [读取和更改设置 (教程)](../tutorial/tutorial_settings)
