# 内联函数

这些函数在 `plugin.h` 中定义。大多数函数的页面都有示例。[查找合适的函数](../tutorial/find_function)按任务列出了这些函数。

| 内联函数 | 说明 |
| --- | --- |
| [Editor\_ActivateTemp](editor_activatetemp) | 激活临时文本。 |
| [Editor\_AddRef](editor_addref) | 递增插件的引用计数。 |
| [Editor\_AutoFill](editor_autofill) | 对 CSV 文档执行自动填充或快速填充操作。 |
| [Editor\_BatchFindInFiles](editor_batchfindinfiles) | 从指定路径中的多个文件中搜索多个字符串。 |
| [Editor\_BatchFindReplace](editor_batchfindreplace) | 搜索或替换多个字符串。 |
| [Editor\_BatchReplaceInFiles](editor_batchreplaceinfiles) | 在指定位置替换多个文件中的多个字符串。 |
| [Editor\_CloseTemp](editor_closetemp) | 关闭临时文本。 |
| [Editor\_Compare](editor_compare) | 比较两个文件。 |
| [Editor\_Convert](editor_convert) | 转换字符。 |
| [Editor\_ConvertCsv](editor_convertcsv) | 转换当前文档的 CSV 格式。 |
| [Editor\_CustomBarOpen](editor_custombaropen) | 打开自定义分栏。 |
| [Editor\_CustomBarClose](editor_custombarclose) | 关闭自定义分栏。 |
| [Editor\_DevToView](editor_devtoview) | 将指定位置的设备（客户端）坐标转换为显示坐标。 |
| [Editor\_DocGetConfigA](editor_docgetconfiga) | 以 ANSI 字符串的形式检索指定文档所选的配置名称。 |
| [Editor\_DocGetConfigW](editor_docgetconfigw) | 为指定的文档检索所选的配置名称并把它作为一个 Unicode 字符串。 |
| [Editor\_DocGetLines](editor_docgetlines) | 检索指定文档的行数。 |
| [Editor\_DocGetModified](editor_docgetmodified) | 检索指定文档的文本的修改状态。 |
| [Editor\_DocInfo](editor_docinfo) | 检索或设置用于 EmEditor 的信息参数之一的值。 |
| [Editor\_DocInfoEx](editor_docinfoex) | 检索或设置用于 EmEditor 的信息参数之一的值。 |
| [Editor\_DocSaveFileA](editor_docsavefilea) | 保存指定文档中的文本到另一个指定的文件中 (ANSI)。 |
| [Editor\_DocSaveFileW](editor_docsavefilew) | 保存指定文档中的文本到另一个指定的文件中 (Unicode)。 |
| [Editor\_DocSetConfigA](editor_docsetconfiga) | 把指定文档变更为一个用 ANSI 字符串指定的配置。 |
| [Editor\_DocSetConfigW](editor_docsetconfigw) | 把指定文档变更为一个用 Unicode 字符串指定的配置。 |
| [Editor\_DoIdle](editor_doidle) | 刷新工具栏，窗口标题，标签页及其他。 |
| [Editor\_EditColumn](editor_editcolumn) | 移动，复制，删除，或合并当前 CSV 文档中的指定列。 |
| [Editor\_EditTemp](editor_edittemp) | 把临时文本作为一个新文档打开。 |
| [Editor\_EnumConfig](editor_enumconfig) | 列举可用的配置。 |
| [Editor\_EnumHighlight](editor_enumhighlight) | 列举高亮的字符串。 |
| [Editor\_EmptyUndoBuffer](editor_emptyundobuffer) | 为撤消和重做命令清空缓冲区。 |
| [Editor\_ExecCommand](editor_execcommand) | 执行一个指定的命令。 |
| [Editor\_ExecPlugin](editor_execplugin) | 执行一个指定的插件。 |
| [Editor\_ExtractFrequent](editor_extractfrequent) | 将常用字符串提取到新文档中。 |
| [Editor\_Filter](editor_filter) | 用指定的字符串以及设定来筛选文档。 |
| [Editor\_FindA](editor_finda) | 搜索一个 ANSI 字符串。 |
| [Editor\_FindInFiles](editor_findinfiles) | 在指定路径的多个文件中搜索一个字符串。 |
| [Editor\_FindInFilesA](editor_findinfilesa) | 在指定路径的多个文件中搜索一个 ANSI 字符串。 |
| [Editor\_FindInFilesW](editor_findinfilesw) | 在指定路径的多个文件中搜索一个 Unicode 字符串。 |
| [Editor\_FindRegex](editor_findregex) | 用正则表达式搜索一个字符串。 |
| [Editor\_FindReplace](editor_findreplace) | 搜索或替换一个字符串。 |
| [Editor\_FindW](editor_findw) | 搜索一个 Unicode 字符串。 |
| [Editor\_Free](editor_free) | 释放一个指定的插件。 |
| [Editor\_GetAccelArray](editor_getaccelarray) | 检索快捷键的数组。 |
| [Editor\_GetActiveString](editor_getactivestring) | 检索活动字符串。 |
| [Editor\_GetAnchorPos](editor_getanchorpos) | 检索选区的原点。 |
| [Editor\_GetAttr](editor_getattr) | 在指定位置检索配置与属性。 |
| [Editor\_GetCaretPos](editor_getcaretpos) | 检索当前光标位置。 |
| [Editor\_GetCell](editor_getcell) | 在指定的单元格内检索 Unicode 文本。 |
| [Editor\_GetClip](editor_getclip) | 在剪贴板记录中的指定位置处检索文本。 |
| [Editor\_GetClipPos](editor_getclippos) | 检索剪贴板记录中的当前位置。 |
| [Editor\_GetCmdID](editor_getcmdid) | 获得插件命令 ID。 |
| [Editor\_GetColor](editor_getcolor) | 检索指定部分的文本、背景颜色以及样式。 |
| [Editor\_GetColumn](editor_getcolumn) | 在 CSV 模式中获取一列文本。 |
| [Editor\_GetConfigA](editor_getconfiga) | 将所选配置名称检索为 ANSI 字符串。 |
| [Editor\_GetConfigW](editor_getconfigw) | 将所选配置名称检索为 Unicode 字符串。 |
| [Editor\_GetDroppedFile](editor_getdroppedfile) | 检索最近拖放的文件。 |
| [Editor\_GetFilter](editor_getfilter) | 检索当前文档的筛选字符串及设定。 |
| [Editor\_GetLineA](editor_getlinea) | 在指定行检索 ANSI 文本。 |
| [Editor\_GetLines](editor_getlines) | 检索当前文档的行数。 |
| [Editor\_GetLineW](editor_getlinew) | 检索指定行的 Unicode 文本。 |
| [Editor\_GetMargin](editor_getmargin) | 检索边距大小。 |
| [Editor\_GetModified](editor_getmodified) | 检索文本的修改状态。 |
| [Editor\_GetMultiSel](editor_getmultisel) | 当存在多个选区时，检索一个指定选区的信息。 |
| [Editor\_GetOutlineLevel](editor_getoutlinelevel) | 检索指定逻辑行的大纲级别。 |
| [Editor\_GetOutputString](editor_getoutputstring) | 检索输出栏中的文本。 |
| [Editor\_GetPageSize](editor_getpagesize) | 检索页面大小。 |
| [Editor\_GetRef](editor_getref) | 检索一个指定插件的引用计数。 |
| [Editor\_GetRedraw](editor_getredraw) | 检索在 EmEditor 中允许或禁止重绘变更的标志。 |
| [Editor\_GetScrollPos](editor_getscrollpos) | 检索滚动条的当前位置。 |
| [Editor\_GetSelEnd](editor_getselend) | 检索选区的结尾字符位置。 |
| [Editor\_GetSelLength](editor_getsellength) | 检索所选文本的长度。 |
| [Editor\_GetSelStart](editor_getselstart) | 检索选区的开始字符位置。 |
| [Editor\_GetSelTextA](editor_getseltexta) | 检索所选的 ANSI 文本。 |
| [Editor\_GetSelTextW](editor_getseltextw) | 检索所选的 Unicode 文本。 |
| [Editor\_GetSelType](editor_getseltype) | 获得选区状态的类型。 |
| [Editor\_GetSelTypeEx](editor_getseltypeex) | 获得选区状态的类型。 |
| [Editor\_GetStatusA](editor_getstatusa) | 检索显示在状态栏上的 ANSI 文本。 |
| [Editor\_GetStatusW](editor_getstatusw) | 检索显示在状态栏上的 Unicode 文本。 |
| [Editor\_GetTextW](editor_gettextw) | 检索文档文本。 |
| [Editor\_GetUnicodeName](editor_getunicodename) | 检索指定字符或字符串的 Unicode 名。 |
| [Editor\_GetVersion](editor_getversion) | 返回版本号。 |
| [Editor\_GetVersionEx](editor_getversion) | 返回版本号和产品类型。 |
| [Editor\_GetWord](editor_getword) | 检索光标位置处的一个单词。 |
| [Editor\_Help](editor_help) | 显示帮助中的指定页面。 |
| [Editor\_Info](editor_info) | 检索或设置用于 EmEditor 的信息参数之一的值。 |
| [Editor\_InsertA](editor_inserta) | 把一个 ANSI 字符串插入到当前光标位置处。 |
| [Editor\_InsertClip](editor_insertclip) | 在剪贴板记录上的指定位置处插入文本。 |
| [Editor\_InsertFileA](editor_insertfilea) | 在光标处插入指定文件内容 (ANSI)。 |
| [Editor\_InsertFileW](editor_insertfilew) | 在光标处插入指定文件内容 (Unicode)。 |
| [Editor\_InsertStringA](editor_insertstringa) | 把一个 ANSI 字符串插入到当前光标位置处。取决于当前属性，这可能会改写已存在的字符串。 |
| [Editor\_InsertStringW](editor_insertstringw) | 把一个 Unicode 字符串插入到当前光标位置处。取决于当前属性，这可能会改写已存在的字符串。 |
| [Editor\_InsertW](editor_insertw) | 把一个 Unicode 字符串插入到当前光标位置处。 |
| [Editor\_IsCharHalfOrFull](editor_ischarhalforfull) | 判断一个指定的字符是全角还是半角。它也可以计算指定字符串的总宽度。 |
| [Editor\_Join](editor_join) | 按指定键列，用一个与 JOIN 操作类似的方法合并两个 CSV 文档，并创建一个新文档。 |
| [Editor\_KeyboardProp](editor_keyboardprop) | 显示指定命令 ID 和配置的键盘属性。 |
| [Editor\_LineFromChar](editor_linefromchar) | 检索包含指定字符索引（序列位置）的行的索引。 |
| [Editor\_LineIndex](editor_lineindex) | 检索在 EmEditor 中一个指定行的第一个字符的字符索引。 |
| [Editor\_LoadConfigA](editor_loadconfiga) | 重新载入由一个 ANSI 字符串指定名称的配置。 |
| [Editor\_LoadConfigW](editor_loadconfigw) | 重新载入由一个 Unicode 字符串指定名称的配置。 |
| [Editor\_LoadFileA](editor_loadfilea) | 把一个指定文件载入到 EmEditor 中 (ANSI)。 |
| [Editor\_LoadFileW](editor_loadfilew) | 把一个指定文件载入到 EmEditor 中 (Unicode)。 |
| [Editor\_LogicalToSerial](editor_logicaltoserial) | 把逻辑坐标转换为序列位置。 |
| [Editor\_LogicalToView](editor_logicaltoview) | 把逻辑坐标转换为显示坐标。 |
| [Editor\_ManageDuplicates](editor_manageduplicates) | 删除重复行或为重复行添加书签。 |
| [Editor\_MatchRegex](editor_matchregex) | 判断一个字符串是否与一个指定的正则表达式相匹配。 |
| [Editor\_Numbering](editor_numbering) | 在光标位置或垂直选区处，插入编号。 |
| [Editor\_OutputDir](editor_outputdir) | 为输出栏设置当前目录。 |
| [Editor\_OutputProcess](editor_outputprocess) | 运行一个程序并将其输出重定向到输出栏。 |
| [Editor\_OutputString](editor_outputstring) | 追加一个字符串到输出栏中。 |
| [Editor\_OverwriteA](editor_overwritea) | 通过在当前光标位置处改写已存在的字符串插入一个 ANSI 字符串。 |
| [Editor\_OverwriteW](editor_overwritew) | 通过在当前光标位置处改写已存在的字符串插入一个 Unicode 字符串。 |
| [Editor\_PivotTable](editor_pivottable) | 在 CSV 文档中创建数据透视表。 |
| [Editor\_QueryStatus](editor_querystatus) | 查询命令的状态，即命令是否可用，以及命令是否处于选中状态。 |
| [Editor\_QueryString](editor_querystring) | 查询与指定的命令相关联的字符串。 |
| [Editor\_QueryStringEx](editor_querystringex) | 查询与指定的命令相关联的字符串。此内联函数支持超过 MAX\_PATH 的长文件路径。 |
| [Editor\_RearrangeColumns](editor_rearrangecolumns) | 重排 CSV 列。 |
| [Editor\_Redraw](editor_redraw) | 在 EmEditor 中允许或禁止重绘变更。 |
| [Editor\_RegQueryValue](editor_regqueryvalue) | 根据 EmEditor 的设定，从注册表或一个 INI 文件中查询一个值。 |
| [Editor\_RegSetValue](editor_regsetvalue) | 根据 EmEditor 的设定，设一个值到注册表或一个 INI 文件中。 |
| [Editor\_Release](editor_release) | 递减插件的引用计数。 |
| [Editor\_RemoveClip](editor_removeclip) | 在剪贴板记录上的指定位置处删除文本。 |
| [Editor\_ReplaceA](editor_replacea) | 替换一个 ANSI 字符串。 |
| [Editor\_ReplaceW](editor_replacew) | 替换一个 Unicode 字符串。 |
| [Editor\_ReplaceInFiles](editor_replaceinfiles) | 在指定位置的多个文件中替换一个字符串。 |
| [Editor\_ReplaceInFilesA](editor_replaceinfilesa) | 在指定位置的多个文件中替换一个 ANSI 字符串。 |
| [Editor\_ReplaceInFilesW](editor_replaceinfilesw) | 在指定位置的多个文件中替换一个 Unicode 字符串。 |
| [Editor\_RotateClip](editor_rotateclip) | 在剪贴板记录上旋转当前位置。 |
| [Editor\_RunMacro](editor_runmacro) | 运行一个宏。 |
| [Editor\_SaveFileA](editor_savefilea) | 保存文本到一个指定的文件中 (ANSI)。 |
| [Editor\_SaveFileW](editor_savefilew) | 保存文本到一个指定的文件中 (Unicode)。 |
| [Editor\_SaveTemp](editor_savetemp) | 保存临时文本。 |
| [Editor\_SerialToLogical](editor_serialtological) | 把序列位置转换为逻辑坐标。 |
| [Editor\_SetAnchorPos](editor_setanchorpos) | 设置选区的原点。 |
| [Editor\_SetCaretPos](editor_setcaretpos) | 指定光标位置。 |
| [Editor\_SetCaretPosEx](editor_setcaretposex) | 移动光标位置并且选择性地扩展选区。 |
| [Editor\_SetCell](editor_setcell) | 在指定的单元格中设置文本。 |
| [Editor\_SetColumn](editor_setcolumn) | 在 CSV 模式中设置一列文本。 |
| [Editor\_SetClipPos](editor_setclippos) | 在剪贴板记录上设置当前位置。 |
| [Editor\_SetConfigA](editor_setconfiga) | 变更为一个用 ANSI 字符串指定的配置。 |
| [Editor\_SetConfigW](editor_setconfigw) | 变更为一个用 Unicode 字符串指定的配置。 |
| [Editor\_SetModified](editor_setmodified) | 变更文本的修改状态。 |
| [Editor\_SetMultiSel](editor_setmultisel) | 当存在多个选区时，设置指定选区的信息。 |
| [Editor\_SetOutlineArray](editor_setoutlinearray) | 为指定的多行设置大纲级别。 |
| [Editor\_SetOutlineLevel](editor_setoutlinelevel) | 为指定的逻辑行设置大纲级别。 |
| [Editor\_SetScrollPos](editor_setscrollpos) | 指定滚动条位置。 |
| [Editor\_SetScrollPosEx](editor_setscrollposex) | 指定滚动条位置。 |
| [Editor\_SetSelLength](editor_setsellength) | 变更选区的字符长度。 |
| [Editor\_SetSelType](editor_setseltype) | 设置选区状态的类型。 |
| [Editor\_SetSelTypeEx](editor_setseltypeex) | 设置选区状态的类型。 |
| [Editor\_SetSelView](editor_setselview) | 变更选区的开始和结束位置。 |
| [Editor\_SetStatusA](editor_setstatusa) | 在状态栏上显示一条 ANSI 消息。 |
| [Editor\_SetStatusW](editor_setstatusw) | 在状态栏上显示一条 Unicode 消息。 |
| [Editor\_ShowOutline](editor_showoutline) | 显示或隐藏大纲。 |
| [Editor\_ShowTip](editor_showtip) | 显示或隐藏工具提示。 |
| [Editor\_Sort](editor_sort) | 排序文档。 |
| [Editor\_SplitColumn](editor_splitcolumn) | 分割当前 CSV 文档的指定列。 |
| [Editor\_ToolbarClose](editor_toolbarclose) | 关闭一个自定义工具栏。 |
| [Editor\_ToolbarOpen](editor_toolbaropen) | 打开自定义工具栏。 |
| [Editor\_ToolbarShow](editor_toolbarshow) | 显示或隐藏一个自定义工具栏。 |
| [Editor\_Unpivot](editor_unpivot) | 通过平展 CSV 数据将列转换为行。 |
| [Editor\_UpdateToolbar](editor_updatetoolbar) | 在工具栏中更新一个按钮的状态。 |
| [Editor\_ViewToDev](editor_viewtodev) | 把指定位置的显示坐标转换为设备（客户端）坐标。 |
| [Editor\_ViewToLogical](editor_viewtological) | 把一个指定位置的显示坐标转换为逻辑坐标。 |

```{toctree}
:maxdepth: 1
:hidden:
editor_activatetemp
editor_addref
editor_autofill
editor_batchfindinfiles
editor_batchfindreplace
editor_batchreplaceinfiles
editor_closetemp
editor_compare
editor_convert
editor_convertcsv
editor_custombarclose
editor_custombaropen
editor_devtoview
editor_docgetconfiga
editor_docgetconfigw
editor_docgetlines
editor_docgetmodified
editor_docinfo
editor_docinfoex
editor_docsavefilea
editor_docsavefilew
editor_docsetconfiga
editor_docsetconfigw
editor_doidle
editor_editcolumn
editor_edittemp
editor_emptyundobuffer
editor_enumconfig
editor_enumhighlight
editor_execcommand
editor_execplugin
editor_extractfrequent
editor_filter
editor_finda
editor_findinfiles
editor_findinfilesa
editor_findinfilesw
editor_findregex
editor_findreplace
editor_findw
editor_free
editor_getaccelarray
editor_getactivestring
editor_getanchorpos
editor_getattr
editor_getcaretpos
editor_getcell
editor_getclip
editor_getclippos
editor_getcmdid
editor_getcolor
editor_getcolumn
editor_getconfiga
editor_getconfigw
editor_getdroppedfile
editor_getfilter
editor_getlinea
editor_getlines
editor_getlinew
editor_getmargin
editor_getmodified
editor_getmultisel
editor_getoutlinelevel
editor_getoutputstring
editor_getpagesize
editor_getredraw
editor_getref
editor_getscrollpos
editor_getselend
editor_getsellength
editor_getselstart
editor_getseltexta
editor_getseltextw
editor_getseltype
editor_getseltypeex
editor_getstatusa
editor_getstatusw
editor_gettextw
editor_getunicodename
editor_getversion
editor_getword
editor_help
editor_info
editor_inserta
editor_insertclip
editor_insertfilea
editor_insertfilew
editor_insertstringa
editor_insertstringw
editor_insertw
editor_ischarhalforfull
editor_join
editor_keyboardprop
editor_linefromchar
editor_lineindex
editor_loadconfiga
editor_loadconfigw
editor_loadfilea
editor_loadfilew
editor_logicaltoserial
editor_logicaltoview
editor_manageduplicates
editor_matchregex
editor_numbering
editor_outputdir
editor_outputprocess
editor_outputstring
editor_overwritea
editor_overwritew
editor_pivottable
editor_querystatus
editor_querystring
editor_querystringex
editor_rearrangecolumns
editor_redraw
editor_regqueryvalue
editor_regsetvalue
editor_release
editor_removeclip
editor_replacea
editor_replaceinfiles
editor_replaceinfilesa
editor_replaceinfilesw
editor_replacew
editor_rotateclip
editor_runmacro
editor_savefilea
editor_savefilew
editor_savetemp
editor_serialtological
editor_setanchorpos
editor_setcaretpos
editor_setcaretposex
editor_setcell
editor_setclippos
editor_setcolumn
editor_setconfiga
editor_setconfigw
editor_setmodified
editor_setmultisel
editor_setoutlinearray
editor_setoutlinelevel
editor_setscrollpos
editor_setscrollposex
editor_setsellength
editor_setseltype
editor_setseltypeex
editor_setselview
editor_setstatusa
editor_setstatusw
editor_showoutline
editor_showtip
editor_sort
editor_splitcolumn
editor_toolbarclose
editor_toolbaropen
editor_toolbarshow
editor_unpivot
editor_updatetoolbar
editor_viewtodev
editor_viewtological
```
