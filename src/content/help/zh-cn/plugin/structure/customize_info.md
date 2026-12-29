# CCustomizeInfo 类

包含[配置](../../howto/customize/config_select)的属性。该类在 `plugin.h` 中定义。 {{win}}

没有任何消息直接使用此结构。插件用[框架](../framework/index)的 `GetProfileBinary` 读取它，用 `WriteProfileBinary` 写入它，然后调用 [`Editor_LoadConfigW`](../macro/editor_loadconfigw)。有关示例，请参阅[EmEditor 的设置 (教程)](../tutorial/editor_settings)。

```cpp
CCustomizeInfo cust;   // 构造函数将所有成员设置为 0
GetProfileBinary( EEREG_CONFIG, szConfig, L"Cust", (LPBYTE)&cust, SIZE_OF_CUSTOMIZE_INFO_OLD );
```

第二个参数是配置的名称，例如 `L"Text"`。

## 不能用这种方法读取的成员

`SIZE_OF_CUSTOMIZE_INFO_OLD` 包括到 `m_szMultiCommentEnd` 为止的所有成员。EmEditor 将以下成员保存在其他位置，因此 `GetProfileBinary` 不会返回它们，它们会保持为空：

- `m_szRegexIgnoreIndent`、`m_szRegexIndentBegin`、`m_szRegexIndentEnd`、`m_szRegexIndentStatement`
- `m_szNewLineComment1`、`m_szNewLineComment2`
- `m_szInitialFolder`、`m_szTemplateFile`

如果需要这些设置，请使用下面各表中列出的宏属性。

## 成员

每个表以[配置属性](../../dlg/properties/index)中的页面命名。最后一列是宏的 `Config` 对象的属性，其页面对该设置进行了说明。表中没有列出的成员是旧成员或保留成员，请不要更改。

### “常规”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nWrapMode` | BYTE | **自动换行** | [`cfg.General.WrapMode`](../../macro/general_prop/wrap_mode) |
| `m_nMarginNormal` | int | **标准行边距** | [`cfg.General.MarginNormal`](../../macro/general_prop/margin_normal) |
| `m_nMarginQuote` | int | **引用行边距** | [`cfg.General.MarginQuote`](../../macro/general_prop/margin_quote) |
| `m_bPasteAnsi` | bool | **总是粘贴为系统默认编码** | [`cfg.General.PasteAnsi`](../../macro/general_prop/paste_ansi) |
| `m_bNoSpaceEdge` | bool | **窗口左边缘不留空白** | [`cfg.General.NoSpaceEdge`](../../macro/general_prop/no_space_edge) |
| `m_bVirtualSpace` | bool | **启用虚空格** | [`cfg.General.VirtualSpace`](../../macro/general_prop/virtual_space) |
| `m_byteShowLineNum` | BYTE | **显示行号**、**显示从0开始的行/列号** | [`cfg.General.ShowLineNumbers`](../../macro/general_prop/show_line_numbers)、[`cfg.General.LineNumbersZeroBase`](../../macro/general_prop/line_numbers_zero_base) |
| `m_bShowLogicalLine` | BYTE | **行列显示** | [`cfg.General.LineColumnMode`](../../macro/general_prop/line_column_mode) |
| `m_bShowRuler` | bool | **显示标尺** | [`cfg.General.ShowRuler`](../../macro/general_prop/show_ruler) |
| `m_bControlIME` | bool | **运行输入法编辑器** | [`cfg.General.OpenIME`](../../macro/general_prop/open_ime) |
| `m_bAllowCtrlChars` | bool | **允许插入控制字符** | [`cfg.General.AllowControlCharacter`](../../macro/general_prop/allow_control_character) |
| `m_bShowPage` | bool | **显示页码** | [`cfg.General.ShowPage`](../../macro/general_prop/show_page) |
| `m_bNoChangeCrLf` | bool | **在剪贴板保留换行符(CR/LF)** | [`cfg.General.PreserveReturnsClipboard`](../../macro/general_prop/preserve_returns_clipboard) |
| `m_szPrefix[MAX_PREFIX_LENGTH]` | WCHAR | **引用字符** | [`cfg.General.QuoteCharacter`](../../macro/general_prop/quote_character) |

### “高亮（1）”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_byteDefHighlight` | BYTE | 要高亮的关键字种类 | - |
| `m_bHilite` | bool | **启用关键词高亮** | [`cfg.Highlight.Enabled`](../../macro/highlight_prop/enabled) |
| `m_chTagLeft` | WCHAR | **开始标签** | [`cfg.Highlight.TagBegin`](../../macro/highlight_prop/tag_begin) |
| `m_chTagRight` | WCHAR | **结束标签** | [`cfg.Highlight.TagEnd`](../../macro/highlight_prop/tag_end) |

### “高亮（2）”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_wParenPairBits` | WORD | **括号对** | - |
| `m_bAutoCompleteParen` | bool | **自动完成括号/引号** | [`cfg.Highlight.AutoCompleteBrackets`](../../macro/highlight_prop/auto_complete_brackets) |
| `m_nSpecialSyntax` | BYTE | **特殊语法** | [`cfg.Highlight.SpecialSyntax`](../../macro/highlight_prop/special_syntax) |
| `m_chEscape` | WCHAR | **引号内的字符串** - **转义字符** | [`cfg.Highlight.EscapeCharacter`](../../macro/highlight_prop/escape_character) |
| `m_bHighlightMatchingTag` | bool | **高亮配对标签** | [`cfg.Highlight.HighlightMatchingTag`](../../macro/highlight_prop/highlight_matching_tag) |
| `m_bHiliteCorresParen` | bool | **高亮配对括号** | [`cfg.Highlight.HighlightMatchingBrackets`](../../macro/highlight_prop/highlight_matching_brackets) |
| `m_bQuoteType` | BYTE | **引号内的字符串** - **单引号**、**引号内的字符串** - **双引号**、**引号内的字符串** - **延续到下一行** | [`cfg.Highlight.QuoteSingle`](../../macro/highlight_prop/quote_single)、[`cfg.Highlight.QuoteDouble`](../../macro/highlight_prop/quote_double)、[`cfg.Highlight.QuoteContinue`](../../macro/highlight_prop/quote_continue) |
| `m_szScriptBegin[MAX_SCRIPT_BEGIN]` | WCHAR | **脚本** - **开始** | [`cfg.Highlight.ScriptBegin`](../../macro/highlight_prop/script_begin) |
| `m_szScriptEnd[MAX_SCRIPT_END]` | WCHAR | **脚本** - **结束** | [`cfg.Highlight.ScriptEnd`](../../macro/highlight_prop/script_end) |
| `m_szMultiCommentBegin[MAX_MULTI_COMMENT_BEGIN]` | WCHAR | **注释** - **开始** | [`cfg.Highlight.CommentBegin`](../../macro/highlight_prop/comment_begin) |
| `m_szMultiCommentEnd[MAX_MULTI_COMMENT_END]` | WCHAR | **注释** - **结束** | [`cfg.Highlight.CommentEnd`](../../macro/highlight_prop/comment_end) |
| `m_szNewLineComment1[MAX_NEW_LINE_COMMENT]` | WCHAR | **注释** - **行注释** (1) | [`cfg.Highlight.LineComment1`](../../macro/highlight_prop/line_comment1) |
| `m_szNewLineComment2[MAX_NEW_LINE_COMMENT]` | WCHAR | **注释** - **行注释** (2) | [`cfg.Highlight.LineComment2`](../../macro/highlight_prop/line_comment2) |

### “显示”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nLineSpace` | char | **行间距** | [`cfg.Display.LineSpace`](../../macro/display_prop/line_space) |
| `m_nCharSpace` | char | **字符间距** | [`cfg.Display.CharacterSpace`](../../macro/display_prop/character_space) |
| `m_nMaxFindHilite` | int | **搜索高亮** | [`cfg.Display.SearchColors`](../../macro/display_prop/search_colors) |
| `m_szPrefixList[MAX_PREFIX_LIST]` | WCHAR | **引用标记** | [`cfg.Display.QuoteMarks`](../../macro/display_prop/quote_marks) |

### “自定义字体”对话框

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_alfScreen[MAX_CHARSET]` | LOGFONTW | 显示字体 | - |
| `m_alfPrint[MAX_CHARSET]` | LOGFONTW | 打印字体 | - |
| `m_bFixedPitchFont` | bool | **仅显示固定间距的字体** | - |
| `m_bUsePrinterFont` | bool | **在下方的列表中包含默认的打印机字体** | [`cfg.Font.UsePrinterFont`](../../macro/font_prop/use_printer_font) |
| `m_bSameFontPrint` | bool | **将显示字体作为打印机字体** | [`cfg.Font.SameFontPrint`](../../macro/font_prop/same_font_print) |

### “链接”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nAS` | UINT | **活动字符串** - **HTML 字符引用**和其他选项 | [`cfg.Highlight.HighlightCharRef`](../../macro/highlight_prop/highlight_char_ref) |
| `m_bRememberVisitedLinks` | bool | **标记访问过的链接** | - |
| `m_abUrlChar[128]` | BYTE | **识别这些字符**、**末尾不允许的字符** | [`cfg.Link.URLCharacters`](../../macro/link_prop/url_characters)、[`cfg.Link.URLCharactersNotEnd`](../../macro/link_prop/url_characters_not_end) |
| `m_bLinkDblclick` | bool | **仅允许双击** | [`cfg.Link.DoubleClickOnly`](../../macro/link_prop/double_click_only) |
| `m_bDBCharUrl` | bool | **URI 以及电邮地址可以包括全角 Unicode 字符** | [`cfg.Link.DBCharURL`](../../macro/link_prop/dbc_har_url) |
| `m_bKanaUrl` | bool | **URI 以及电邮地址可以包括半角 Unicode 字符** | [`cfg.Link.KanaURL`](../../macro/link_prop/kana_url) |

### “制表符/缩进”对话框

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nTabSpace` | int | **Tab 间距** | [`cfg.Indent.TabColumns`](../../macro/indent_prop/tab_columns) |
| `m_bInsertSpacesTab` | bool | **插入空格代替制表符** | [`cfg.Indent.InsertSpaces`](../../macro/indent_prop/insert_spaces) |
| `m_chIndentBegin` | WCHAR | **开始缩进** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_chIndentEnd` | WCHAR | **结束缩进** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_chEndOfStatement` | WCHAR | **语句结束** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |
| `m_nIndentSpace` | int | **缩进间距** | [`cfg.Indent.IndentColumns`](../../macro/indent_prop/indent_columns) |
| `m_bRegexIndent` | BYTE | **使用正则表达式** | [`cfg.Indent.RegExp`](../../macro/indent_prop/reg_exp) |
| `m_bAutoIndent` | bool | **启用自动缩进** | [`cfg.Indent.AutoIndent`](../../macro/indent_prop/auto_indent) |
| `m_bWrapIndent` | BYTE | **换行缩进** | [`cfg.Indent.WrapIndent`](../../macro/indent_prop/wrap_indent) |
| `m_szRegexIgnoreIndent[MAX_REGEX_INDENT]` | WCHAR | **忽略正则表达式之后的内容** | [`cfg.Indent.IgnoreAfter`](../../macro/indent_prop/ignore_after) |
| `m_szRegexIndentBegin[MAX_REGEX_INDENT]` | WCHAR | **开始缩进** | [`cfg.Indent.Begin`](../../macro/indent_prop/begin) |
| `m_szRegexIndentEnd[MAX_REGEX_INDENT]` | WCHAR | **结束缩进** | [`cfg.Indent.End`](../../macro/indent_prop/end) |
| `m_szRegexIndentStatement[MAX_REGEX_INDENT]` | WCHAR | **语句结束** | [`cfg.Indent.EndOfStatement`](../../macro/indent_prop/end_of_statement) |

### “换行”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_bWordWrap` | bool | **启用单词断行** | [`cfg.Wrap.WordWrap`](../../macro/wrap_prop/word_wrap) |
| `m_bKinsokuWrap` | bool | **换行时遵守以下符号限制** | [`cfg.Wrap.Kinsoku`](../../macro/wrap_prop/kinsoku) |
| `m_bWordWrapMark` | bool | **启用符号后的单词断行** | [`cfg.Wrap.WordWrapAfterMarks`](../../macro/wrap_prop/word_wrap_after_marks) |
| `m_szKinsokuBegin[MAX_KINSOKU_BEGIN]` | WCHAR | **行首不允许的符号** | [`cfg.Wrap.KinsokuBegin`](../../macro/wrap_prop/kinsoku_begin) |
| `m_szKinsokuEnd[MAX_KINSOKU_END]` | WCHAR | **行末不允许的符号** | [`cfg.Wrap.KinsokuEnd`](../../macro/wrap_prop/kinsoku_end) |

### “不换行”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_bFaceWrap` | bool | **启用单词不断行** | [`cfg.NoWrap.Enabled`](../../macro/no_wrap_prop/enabled) |

### “段落标记”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_bShowUserDefinedGuides` | bool | **显示用户自定义参考线** | [`cfg.Mark.ShowUserDefinedGuides`](../../macro/mark_prop/show_user_defined_guides) |
| `m_bTrackChanges` | bool | **高亮更改过的/变更已保存的行** | - |
| `m_bShowIndentGuides` | bool | **显示缩进线** | [`cfg.Mark.ShowIndentGuides`](../../macro/mark_prop/show_indent_guides) |
| `m_bShowEOF` | bool | **显示文件结束标记** | [`cfg.Mark.ShowEOF`](../../macro/mark_prop/show_eof) |
| `m_bShowCR` | bool | **显示换行符** | [`cfg.Mark.ShowReturns`](../../macro/mark_prop/show_returns) |
| `m_bShowTab` | bool | **显示制表符** | [`cfg.Mark.ShowTabs`](../../macro/mark_prop/show_tabs) |
| `m_bCrLfSeparateMark` | bool | **用不同的标记显示 CR 和 LF** | [`cfg.Mark.CrLfDifferent`](../../macro/mark_prop/cr_lf_different) |
| `m_bShowDbSpace` | bool | **显示全角空格** | [`cfg.Mark.ShowDBSpaces`](../../macro/mark_prop/show_db_spaces) |
| `m_bShowSpace` | bool | **显示空格** | [`cfg.Mark.ShowSpaces`](../../macro/mark_prop/show_spaces) |
| `m_bShowControl` | bool | **显示控制字符** | [`cfg.Mark.ShowControlCharacters`](../../macro/mark_prop/show_control_characters) |

### “滚动”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_ptShowScrollBar` | POINT | **水平滚动条**、**垂直滚动条** | [`cfg.Scroll.HorizontalBar`](../../macro/scroll_prop/horizontal_bar)、[`cfg.Scroll.VerticalBar`](../../macro/scroll_prop/vertical_bar) |
| `m_byteMinimapAspectPercent` | BYTE | **迷你地图** - **纵横比** | - |
| `m_byteScrollFlags` | BYTE | 垂直滚动条上的标记和迷你地图 | - |
| `m_bShowOneLineAbove` | bool | **总是显示光标上/下1行** | - |
| `m_byteMinimapZoomPercent` | BYTE | **迷你地图** - **缩放** | - |
| `m_bShowScrollOnlyActive` | bool | **只在活动窗格中显示滚动条** | [`cfg.Scroll.ShowOnlyActive`](../../macro/scroll_prop/show_only_active) |
| `m_byteSmoothScrollSpeed` | BYTE | **速度** | [`cfg.Scroll.SmoothSpeed`](../../macro/scroll_prop/smooth_speed) |
| `m_bHorzGrid` | bool | **水平格线** | [`cfg.Scroll.HorizontalGrid`](../../macro/scroll_prop/horizontal_grid) |
| `m_bPageVScroll` | bool | **总是启用1页垂直滚动** | [`cfg.Scroll.VerticalPage`](../../macro/scroll_prop/vertical_page) |
| `m_bPageHScroll` | bool | **总是启用1页水平滚动** | [`cfg.Scroll.HorizontalPage`](../../macro/scroll_prop/horizontal_page) |
| `m_bHalfPageScroll` | bool | **滚动半页** | [`cfg.Scroll.HalfPage`](../../macro/scroll_prop/half_page) |
| `m_bMoveCursorScroll` | bool | **通过滚动位置移动光标** | [`cfg.Scroll.MoveCursorScroll`](../../macro/scroll_prop/move_cursor_scroll) |
| `m_bHorzLine` | bool | **水平线** | [`cfg.Scroll.HorizontalLine`](../../macro/scroll_prop/horizontal_line) |
| `m_bVertLine` | bool | **垂直线** | [`cfg.Scroll.VerticalLine`](../../macro/scroll_prop/vertical_line) |
| `m_byteScrollFlagsEx` | BYTE | **每次滚动两行**和其他选项 | [`cfg.Scroll.DoubleLineScroll`](../../macro/scroll_prop/double_line_scroll) |
| `m_bFastKeyRepeat` | bool | **加快移动光标** | [`cfg.Scroll.FastCursorMove`](../../macro/scroll_prop/fast_cursor_move) |
| `m_bSmoothScroll` | bool | **平滑滚动** | [`cfg.Scroll.Smooth`](../../macro/scroll_prop/smooth) |

### “文件”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nEncodingRead` | int | **文件打开时的编码** | [`cfg.File.Encoding`](../../macro/file_prop/encoding) |
| `m_bPreferUtf8` | bool | **优先选择 UTF-8** | - |
| `m_nCheckFileChanged` | BYTE | **被其他程序更改时** | [`cfg.File.CheckFileChanged`](../../macro/file_prop/check_file_changed) |
| `m_bCheckFileDeleted` | bool | **文件删除时提示** | - |
| `m_bPromptInvalidChar` | bool | **如果发现无效字符时进行提示** | [`cfg.File.PromptInvalid`](../../macro/file_prop/prompt_invalid) |
| `m_byteDetectSV` | BYTE | **要检测的 CSV 文件** (1)、**要检测的 CSV 文件** (2)、**要检测的 CSV 文件** (3) | [`cfg.File.DetectCSV`](../../macro/file_prop/detect_csv)、[`cfg.File.DetectTSV`](../../macro/file_prop/detect_tsv)、[`cfg.File.DetectDSV`](../../macro/file_prop/detect_dsv) |
| `m_bNotepadDiary` | bool | **创建与记事本兼容的日志文件** | [`cfg.File.NotepadDiary`](../../macro/file_prop/notepad_diary) |
| `m_bPromptNullFile` | bool | **如果发现空字符时进行提示** | [`cfg.File.PromptNull`](../../macro/file_prop/prompt_null) |
| `m_bytePromptCrLf` | BYTE | **换行符不一致时进行提示** | [`cfg.File.PromptInconsistentReturns`](../../macro/file_prop/prompt_inconsistent_returns) |
| `m_bFullPath` | bool | **显示包含完整路径的文件名** | [`cfg.File.ShowFullPath`](../../macro/file_prop/show_full_path) |
| `m_bDetectUnicode` | bool | **检测 Unicode 签名(BOM)** | [`cfg.File.DetectUnicodeSignature`](../../macro/file_prop/detect_unicode_signature) |
| `m_bNoFullPathIfNotActive` | bool | **失去焦点时不显示完整路径** | [`cfg.File.NoFullPathIfNotActive`](../../macro/file_prop/no_full_path_if_not_active) |
| `m_bDetectUTF8` | bool | **检测 UTF-8** | [`cfg.File.DetectUTF8`](../../macro/file_prop/detect_utf8) |
| `m_bDetectCharset` | bool | **检测 HTML/XML 字符集** | [`cfg.File.DetectCharset`](../../macro/file_prop/detect_charset) |
| `m_bDetectAll` | bool | **全部检测** | [`cfg.File.DetectAll`](../../macro/file_prop/detect_all) |

### “新建文件详细信息”对话框

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nEncodingNew` | UINT | **编码** | [`cfg.FileNew.Encoding`](../../macro/file_new_prop/encoding) |
| `m_nCrLfNew` | BYTE | **换行符** | [`cfg.FileNew.ReturnMethod`](../../macro/file_new_prop/return_method) |
| `m_bNewTemplate` | bool | **使用模板** | [`cfg.FileNew.UseTemplate`](../../macro/file_new_prop/use_template) |
| `m_bInitialFolder` | bool | **设置初始文件夹** | [`cfg.FileNew.SetInitialFolder`](../../macro/file_new_prop/set_initial_folder) |
| `m_bSignatureNew` | bool | **添加 Unicode 签名(BOM)** | [`cfg.FileNew.UnicodeSignature`](../../macro/file_new_prop/unicode_signature) |
| `m_szInitialFolder[MAX_PATH]` | WCHAR | **初始文件夹** | [`cfg.FileNew.InitialFolder`](../../macro/file_new_prop/initial_folder) |
| `m_szTemplateFile[MAX_PATH]` | WCHAR | **模板文件** | [`cfg.FileNew.TemplateFile`](../../macro/file_new_prop/template_file) |

### “保存详细信息”对话框

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nEncodingWrite` | int | **编码** | [`cfg.FileSave.Encoding`](../../macro/file_save_prop/encoding) |
| `m_nCrLfWrite` | BYTE | **换行符** | [`cfg.FileSave.ReturnMethod`](../../macro/file_save_prop/return_method) |
| `m_bEnsureFinalNL` | bool | **确保每个文件末尾都有换行符** | - |
| `m_bSaveAsNameEntity` | bool | **使用命名实体引用** | [`cfg.FileSave.NamedEntity`](../../macro/file_save_prop/named_entity) |
| `m_byteUntitled` | BYTE | **自动为无标题文档命名** | [`cfg.FileSave.NameUntitled`](../../macro/file_save_prop/name_untitled) |
| `m_bPromptRename` | bool | **更名时在删除旧文件前提示** | [`cfg.FileSave.PromptRename`](../../macro/file_save_prop/prompt_rename) |
| `m_bSaveTabToSpace` | bool | **把 Tab 保存为空格** | [`cfg.FileSave.TabsAsSpaces`](../../macro/file_save_prop/tabs_as_spaces) |
| `m_bSaveInsertCR` | bool | **保存时插入换行符** | [`cfg.FileSave.InsertReturns`](../../macro/file_save_prop/insert_returns) |
| `m_bDeleteEmpty` | bool | **保存时删除空文件** | [`cfg.FileSave.DeleteEmpty`](../../macro/file_save_prop/delete_empty) |
| `m_bSaveNotModified` | bool | **总是启用保存(即使文件未被修改)** | [`cfg.FileSave.AlwaysEnabled`](../../macro/file_save_prop/always_enabled) |
| `m_bSignatureWrite` | bool | **添加一个 Unicode 签名(BOM)** | [`cfg.FileSave.UnicodeSignature`](../../macro/file_save_prop/unicode_signature) |
| `m_byteDeleteSpaceEnd` | BYTE | **删除行末空格** | [`cfg.FileSave.DeleteSpacesAtEnd`](../../macro/file_save_prop/delete_spaces_at_end) |
| `m_bSaveAsEntity` | bool | **把 Unicode 保存为 HTML/XML 字符引用** | [`cfg.FileSave.NumericEntity`](../../macro/file_save_prop/numeric_entity) |
| `m_szDefExt[MAX_DEF_EXT]` | WCHAR | **默认扩展名** | [`cfg.FileSave.DefaultExtension`](../../macro/file_save_prop/default_extension) |

### “自动保存”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nAutoSaveTime` | UINT | **分钟** | [`cfg.AutoSave.Interval`](../../macro/auto_save_prop/interval) |
| `m_bAutoSave` | bool | **自动保存间隔** | [`cfg.AutoSave.Enabled`](../../macro/auto_save_prop/enabled) |
| `m_bAutoSaveFolder` | bool | **保存到自动保存文件夹** | [`cfg.AutoSave.SaveToFolder`](../../macro/auto_save_prop/save_to_folder) |
| `m_bRenameAutoSave` | bool | **如果文件名已存在，重命名文件** | [`cfg.AutoSave.RenameIfSameNameExists`](../../macro/auto_save_prop/rename_if_same_name_exists) |
| `m_szAutoSavePath[MAX_PATH]` | WCHAR | **自动保存文件夹** | [`cfg.AutoSave.Folder`](../../macro/auto_save_prop/folder) |

### “备份”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_bUseRecycleBin` | bool | **使用回收站进行备份** | [`cfg.Backup.UseRecycleBin`](../../macro/backup_prop/use_recycle_bin) |
| `m_bBackupFolder` | bool | **保存备份文件到备份文件夹** | [`cfg.Backup.SaveToFolder`](../../macro/backup_prop/save_to_folder) |
| `m_bFolderIfRecycleFailed` | bool | **如果回收站不可用，则保存到备份文件夹** | [`cfg.Backup.SaveToFolderIfRecycleFailed`](../../macro/backup_prop/save_to_folder_if_recycle_failed) |
| `m_bRenameBackup` | BYTE | **如果文件名已存在，重命名文件** | [`cfg.Backup.RenameIfSameNameExists`](../../macro/backup_prop/rename_if_same_name_exists) |
| `m_bBackupSame` | bool | **保存备份文件到源文件所在文件夹** | [`cfg.Backup.SaveToSameFolder`](../../macro/backup_prop/save_to_same_folder) |
| `m_szBackupPath[MAX_PATH]` | WCHAR | **备份文件夹** | [`cfg.Backup.Folder`](../../macro/backup_prop/folder) |

### “拼写检查”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_bSpellQuote` | bool | **引用行** | [`cfg.Spell.Quote`](../../macro/spell_prop/quote) |
| `m_bSpellSingleQuotes` | bool | **单引号内的字符串** | [`cfg.Spell.SingleQuotes`](../../macro/spell_prop/singlequotes) |
| `m_bSpellDoubleQuotes` | bool | **双引号内的字符串** | [`cfg.Spell.DoubleQuotes`](../../macro/spell_prop/doublequotes) |
| `m_bSpellComment` | bool | **注释** | [`cfg.Spell.Comment`](../../macro/spell_prop/comment) |
| `m_bSpellScript` | bool | **脚本** | [`cfg.Spell.Script`](../../macro/spell_prop/script) |
| `m_bSpellInTag` | bool | **标签** | [`cfg.Spell.InTag`](../../macro/spell_prop/intag) |
| `m_bSpellHilite` | bool | **已高亮的文本** | [`cfg.Spell.Highlight`](../../macro/spell_prop/highlight) |
| `m_bSpellHyperlink` | bool | **超链接** | [`cfg.Spell.Hyperlink`](../../macro/spell_prop/hyperlink) |
| `m_bSpellRest` | bool | **未指定的文本** | [`cfg.Spell.Rest`](../../macro/spell_prop/rest) |
| `m_bSpell` | bool | **进行拼写检查** | [`cfg.Spell.Enabled`](../../macro/spell_prop/enabled) |
| `m_bSpellCamelCase` | bool | **支持驼峰式大小写** | [`cfg.Spell.CamelCase`](../../macro/spell_prop/camelcase) |

### “打印”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_nPrinterMarginTop` | int | 纸张的上边距 | - |
| `m_nPrinterMarginBottom` | int | 纸张的下边距 | - |
| `m_nPrinterMarginLeft` | int | 纸张的左边距 | - |
| `m_nLineSpacePrint` | char | **行间距** | [`cfg.Print.LineSpace`](../../macro/print_prop/line_space) |
| `m_bWrapPagePrint` | bool | **打印时按页面换行** | [`cfg.Print.WrapPage`](../../macro/print_prop/wrap_page) |
| `m_nPrinterMarginRight` | int | 纸张的右边距 | - |
| `m_bEnableHeader` | bool | 是否打印页眉 | - |
| `m_bEnableFooter` | bool | 是否打印页脚 | - |
| `m_bPrintLineNum` | bool | **打印行号** | [`cfg.Print.ShowLineNumbers`](../../macro/print_prop/show_line_numbers) |
| `m_bIgnoreColorPrint` | bool | **忽略颜色与下划线** | [`cfg.Print.IgnoreColor`](../../macro/print_prop/ignore_color) |
| `m_bPrintSeparatingLines` | bool | **绘制分隔线** | [`cfg.Print.DrawSeparatingLines`](../../macro/print_prop/draw_separating_lines) |
| `m_szHeader[MAX_HEADER]` | WCHAR | **页眉** | [`cfg.Print.Header`](../../macro/print_prop/header) |
| `m_szFooter[MAX_FOOTER]` | WCHAR | **页脚** | [`cfg.Print.Footer`](../../macro/print_prop/footer) |

### “语言服务器”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_byteLsp` | BYTE | **启用语言服务器协议**、**文档类型**、**显示悬停工具提示**、**显示完成列表** | [`cfg.LanguageServer.Enabled`](../../macro/language_server_prop/enabled)、[`cfg.LanguageServer.Type`](../../macro/language_server_prop/type)、[`cfg.LanguageServer.ShowTooltip`](../../macro/language_server_prop/show_tooltip)、[`cfg.LanguageServer.ShowCompletionList`](../../macro/language_server_prop/show_completion_list) |

### “语法检查”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_byteValidator` | BYTE | 该页面的所有设置 | - |

### “字符检查”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_byteCharCheck` | BYTE | 该页面的所有复选框 | [`cfg.FileSave.PromptUnicode`](../../macro/file_save_prop/prompt_unicode) |

### “AI 辅助”页面

| 成员 | 类型 | 设置 | 宏属性 |
| --- | --- | --- | --- |
| `m_byteAiAssistOutput` | BYTE | **输出长度** | - |
| `m_byteAiAssistInput` | BYTE | **输入长度** | - |
| `m_byteAiAssistConfPercent` | BYTE | **置信水平** | - |
| `m_byteAiAssistFlags` | BYTE | **启用 AI 辅助写作**和其他选项 | - |

## 值

常数的名称在 `plugin.h` 中定义。如果没有对应的常数，请使用数字。

| 成员 | 值 |
| --- | --- |
| `m_nWrapMode` | `WRAP_NONE`、`WRAP_BY_CHAR`、`WRAP_BY_WINDOW`、`WRAP_BY_PAPER` |
| `m_byteShowLineNum` | `LINE_NUM_SHOW` 和 `LINE_NUM_ZERO_BASE` 的组合 |
| `m_ptShowScrollBar` | `x` 是水平滚动条，`y` 是垂直滚动条。0：从不显示，1：仅在必要时显示，2：始终显示 |
| `m_nEncodingRead`、`m_nEncodingNew`、`m_nEncodingWrite` | 编码。请参阅[编码常数](../const/encoding) |
| `m_nCrLfNew` | 0：CR+LF，1：仅 CR，2：仅 LF |
| `m_nCrLfWrite` | 0：不更改，1：CR+LF，2：仅 CR，3：仅 LF |
| `m_nCheckFileChanged` | `CHECK_FILE_CHANGED_NONE`、`CHECK_FILE_CHANGED_PROMPT`、`CHECK_FILE_CHANGED_AUTO`、`CHECK_FILE_CHANGED_EXCLUSIVE` |
| `m_bytePromptCrLf` | `PROMPT_CRLF_NONE`、`PROMPT_CRLF_PROMPT`、`PROMPT_CRLF_NO_BINARY` |
| `m_byteDetectSV` | **CSV 格式** 列表中前八个格式各对应一个位。在默认列表中，1 是 CSV，2 是 TSV，4 是用户定义的分隔符 |
| `m_nMaxFindHilite` | **搜索高亮** 的数量减 1。-1 表示不使用搜索高亮 |
| `m_byteUntitled` | `UNTITLED_NAME` 和 `UNTITLED_NO_SEQ_NUM` 的组合 |
| `m_byteDeleteSpaceEnd` | `DELETE_SPACE_END_NO`、`DELETE_SPACE_END_YES`、`DELETE_SPACE_END_EXCEPT_CURSOR` |
| `m_bRenameBackup` | `RENAME_BACKUP_ENABLED`、`RENAME_BACKUP_DATETIME`、`BACKUP_ATTR_HIDDEN` 和 `BACKUP_ATTR_READONLY` 的组合 |
| `m_byteDefHighlight` | `DEF_HIGHLIGHT_NONE`：仅用户定义的字符串，`DEF_HIGHLIGHT_ONLY`：仅默认关键字，`DEF_HIGHLIGHT_ADD`：两者 |
| `m_nSpecialSyntax` | `SPECIAL_SYNTAX_NONE`、`SPECIAL_SYNTAX_HTML`、`SPECIAL_SYNTAX_HTML_EMBEDDED`、`SPECIAL_SYNTAX_MARKDOWN` |
| `m_bQuoteType` | `QUOTE_SINGLE`、`QUOTE_DOUBLE` 和 `QUOTE_CONTINUE` 的组合 |
| `m_wParenPairBits` | 该页面列表中的每一对括号对应一个位。最低位对应第一对。 |
| `m_bRegexIndent` | `REGEX_INDENT_NONE`、`REGEX_INDENT_ALLOW_ALL`、`REGEX_INDENT_NL_ONLY` |
| `m_abUrlChar` | 每个 ASCII 字符对应一个值。0：不用于链接，1：可用于链接，2：可用于链接，但不能位于链接的末尾 |
| `m_byteScrollFlags` | `SCROLL_FLAG_MARKS`、`SCROLL_FLAG_SHOW_MODIFIED`、`SCROLL_FLAG_SHOW_BOOKMARKS`、`SCROLL_FLAG_SHOW_FIND`、`SCROLL_FLAG_SHOW_CARET`、`SCROLL_FLAG_MINIMAP`、`SCROLL_FLAG_SHOW_ENTIRE` 和 `SCROLL_FLAG_SHOW_ARROWS` 的组合 |
| `m_byteScrollFlagsEx` | `SCROLL_FLAG_EX_SCROLL_2_LINES`、`SCROLL_FLAG_EX_3D_LOOK` 和 `SCROLL_FLAG_EX_MINIMAP_HOVER` 的组合 |
| `m_nPrinterMarginTop` 和其他三个边距 | 以 1/1000 英寸为单位 |
| `m_alfScreen`、`m_alfPrint` | 每个字体分类对应一种字体。索引是 `CHARSET_DEFAULT` 或 `CHARSET_JAPANESE` 等常数。 |
| `m_byteLsp` | `LSP_ENABLED`、`LSP_SHOW_TOOLTIP`、`LSP_SHOW_COMPLETION_LIST` 和一个 `LSP_TYPE_PYTHON` 之类的常数的组合 |
| `m_byteValidator` | `VALIDATOR_ENABLED`、一个 `VALIDATOR_TYPE_JSON` 之类的常数，以及 `VALIDATOR_SHOW_NONE`、`VALIDATOR_SHOW_OPENED` 和 `VALIDATOR_SHOW_ON_ERRORS` 之一的组合 |
| `m_byteCharCheck` | `CC_INVALID`、`CC_CHECK_SAVING`、`CC_INVISIBLE`、`CC_CONTROL`、`CC_SURROGATE`、`CC_USER_DEFINED` 和 `CC_ACCEPT_USER_DEFINED` 的组合 |
| `m_byteAiAssistFlags` | `AI_ASSIST_FLAG_ENABLED`、`AI_ASSIST_FLAG_ONLY_FORCED`、`AI_ASSIST_FLAG_DONT_SHOW_AFTER`、`AI_ASSIST_FLAG_SHOW_CONFIDENT` 和 `AI_ASSIST_SET_TEMPERATURE` 的组合 |
| `m_byteAiAssistConfPercent`、`m_byteAiAssistInput`、`m_byteAiAssistOutput` | 0 表示默认值，分别为 70、3 和 5 |

## 另请参阅

- [EmEditor 的设置 (教程)](../tutorial/editor_settings)
- [配置的所有设置](../../macro/config/settings_list)
- [Editor\_GetConfigW](../macro/editor_getconfigw)
- [Editor\_EnumConfig](../macro/editor_enumconfig)
