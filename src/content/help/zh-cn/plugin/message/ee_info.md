# EE\_INFO

检索或设置用于 EmEditor 的信息参数之一的值。你能明确地发送该消息或用
[Editor\_Info](../macro/editor_info)， [Editor\_DocInfo](../macro/editor_docinfo)，或 [Editor\_DocInfoEx](../macro/editor_docinfoex) 内联函数。

```cpp
EE_INFO
wParam = (WPARAM)(int)nCmd;
lParam = (LPARAM)lParam;
```

或

```cpp
EE_INFO
wParam = MAKEWPARAM(nCmd, iDoc+1);
lParam = (LPARAM)lParam;
```

## 参数

`nCmd`

指定要检索或设置的参数。这个参数可以是下面表格中所列的值之一。

| nCmd | 含义 | lParam | 返回值 |
| --- | --- | --- | --- |
| EI\_GET\_ENCODE | 检索要保存文件的编码方式。 | 不使用。 | (int)nCP<br> 编码方式。 |
| EI\_SET\_ENCODE | 设置一个保存文件的编码方式。在快速查看模式下，此命令无效。 | (UINT)nCP<br> 指定一个常量名以 CODEPAGE\_ 开头的编码方式。 | 不使用。 |
| EI\_GET\_SIGNATURE | 检索是否要给 Unicode/UTF-8 文件添加签名 (BOM)。 | 不使用。 | (BOOL)bSignature<br> TRUE，签名。 |
| EI\_SET\_SIGNATURE | 设置是否要给 Unicode/UTF-8 文件添加签名 (BOM)。 | (BOOL)bSignature<br> TRUE，签名。 | 不使用。 |
| EI\_GET\_FONT\_CHARSET | 检索一个要显示的字符集。 | 不使用。 | (int)nCharset<br> 字符集。 |
| EI\_SET\_FONT\_CHARSET | 设置一个要显示的字符集。 | (int)nCharset<br> 指定一个常量名以 CHARSET\_ 开头的字符集。 | 不使用。 |
| EI\_GET\_FONT\_CP | 检索显示字体所使用的代码页。 | 不使用。 | (UINT)nCP<br> 该代码页。 |
| EI\_GET\_INPUT\_CP | 检索输入语言所使用的代码页。 | 不使用。 | (UINT)nCP<br> 该代码页。 |
| EI\_GET\_SHOW\_TAG | 检索是否显示被高亮的标签。 | 不使用。 | (BOOL)bShowTag<br> TRUE 表示高亮标签。 |
| EI\_SET\_SHOW\_TAG | 设置是否显示被高亮的标签。 | (BOOL)bShowTag<br> TRUE 表示高亮标签。 | 不使用。 |
| EI\_GET\_FILE\_NAMEA | 以 ANSI 字符串的形式检索当前打开的文件名。 | (LPSTR)szFileName<br> 指定一个指针指向缓冲区来检索文件名。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_FILE\_NAME\_EX | 用 Unicode 检索当前打开的文件名。支持 Version 20.6 或之后的版本。 | (STRING\_BUF\*)pStringBuf<br> 指定一个指针指向检索文件名的 [STRING\_BUF](../structure/string_buf) 结构。 | 不使用。 |
| EI\_GET\_FILE\_NAMEW | 检索当前打开的文件名，用 Unicode 表示。如果路径达到或超过 MAX\_PATH 个字符，则结果为空字符串。对于长路径，请使用 EI\_GET\_FILE\_NAME\_EX。 | (LPWSTR)szFileName<br> 指定一个指针指向缓冲区来检索文件名。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_SET\_FILE\_NAMEW | 重命名文档的文件。EmEditor 会以新名称保存文档（包括未保存的更改），并删除旧文件。如果文档没有标题，则只更改其名称而不保存文件。支持 Version 21.6 或之后的版本。 | (LPCWSTR)pszName<br> 指定新文件的完整路径。 | (HRESULT)hr<br>如果失败则返回负值。 |
| EI\_IS\_PROPORTIONAL\_FONT | 检索显示字体是否为比例字体。 | 不使用。 | (BOOL)bProportionalFont |
| EI\_GET\_NEXT\_BOOKMARK | 查找下一个书签位置。 | (INT\_PTR)yLine<br> 指定一个从零开始的逻辑行。搜索从该行的下一行开始。-1 会从文档开始处搜索。 | (INT\_PTR)yLine<br> 返回找到的逻辑行。如果没有找到，则返回 -1。 |
| EI\_GET\_HILITE\_FIND | 检索被搜索的字符串是否被高亮。 | 不使用。 | (BOOL)bShowFindHilite |
| EI\_SET\_HILITE\_FIND | 设置被搜索的字符串是否被高亮。在快速查看模式下，TRUE 不起作用。 | (BOOL)bShowFindHilite | 不使用。 |
| EI\_GET\_APP\_VERSIONA | 检索版本名称为一个 ANSI 字符串。 | (LPSTR)szVersionName<br> 指定一个指针指向一个缓冲区来检索版本字符串。缓冲区必须是 MAX\_PATH 字符长度包括终止空字符。 | 不使用。 |
| EI\_GET\_APP\_VERSIONW | 检索版本名称为一个 Unicode 字符串。 | (LPWSTR)szVersionName<br> 指定一个指针指向一个缓冲区来检索版本字符串。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_READ\_ONLY | 检索文档是否为只读模式。 | 不使用。 | (BOOL)bReadOnly |
| EI\_IS\_WINDOW\_COMBINED | 检索窗口是否被合并。 | 不使用。 | (BOOL)bCombined |
| EI\_WINDOW\_COMBINE | 设置窗口是否被合并。 | (BOOL)bCombined<br> TRUE 表示合并窗口，FALSE 表示分隔窗口。 | 不使用。 |
| EI\_IS\_UNDO\_COMBINED | 检索一个被插入的字符串是否能作为一个整体撤消。 | 不使用。 | (BOOL)bCombined |
| EI\_GET\_DOC\_COUNT | 检索在当前框架窗口中打开文档的数目 (仅适用于 EmEditor 5.00 或之后的版本)。 | (int)nFlag<br> FLAG\_TAB\_INDEX (0) 计算标签数，FLAG\_REAL\_DOC\_INDEX (1) 计算拆分窗口中唯一的单个文档数。 | (int)nCount<br> 返回打开文档数；如果 nFlag 无效，则返回 0。 |
| EI\_INDEX\_TO\_DOC | 把一个文档索引转换为文档句柄(仅适用于 EmEditor 5.00 或之后的版本)。 | 指定从零开始的文档索引。 | (HEEDOC)hDoc<br> 返回文档的句柄；如果没有这样的文档，则返回 NULL。如果该标签页的拆分窗口中有两个文档，则返回第一个文档，即使另一个文档处于活动状态。 |
| EI\_DOC\_TO\_INDEX | 把一个文档句柄转换为文档索引。 | 指定文档的句柄。 | (int)nIndex<br> 返回从零开始的文档索引；如果文档不在此框架窗口中，则返回 -1。 |
| EI\_ZORDER\_TO\_DOC | 把一个文档的叠置顺序 (z-order) 转换为一个文档句柄。 | 指定从零开始的文档叠置顺序。 | (HEEDOC)hDoc<br> 返回文档的句柄；如果没有这样的文档，则返回 NULL。如果该标签页的拆分窗口中有两个文档，则返回第一个文档，即使另一个文档处于活动状态。 |
| EI\_DOC\_TO\_ZORDER | 把一个文档句柄转换为一个文档的叠置顺序 (z-order)。 | 指定文档的句柄。该文档必须在此框架窗口中打开。 | (int)nZOrder<br> 返回从零开始的文档叠置顺序。 |
| EI\_GET\_ACTIVE\_INDEX | 检索活动文档的索引。 | (int)nFlag<br> FLAG\_TAB\_INDEX (0) 检索标签索引，FLAG\_REAL\_DOC\_INDEX (1) 检索在拆分窗口中唯一的单个文档之间的索引。 | (int)nIndex<br> 返回从零开始的文档索引。 |
| EI\_SET\_ACTIVE\_INDEX | 激活 iDoc 指定的文档。请与 [Editor\_DocInfo](../macro/editor_docinfo) 一起使用。 | 不使用。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功，返回 FALSE。 |
| EI\_GET\_FULL\_TITLEA | 以 ANSI 字符串的形式检索文档的完整标题。如果文档已修改，标题会包含星号 (\*)。 | (LPSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_FULL\_TITLEW | 以 Unicode 字符串的形式检索文档的完整标题。如果文档已修改，标题会包含星号 (\*)。 | (LPWSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_SHORT\_TITLEA | 以 ANSI 字符串的形式检索文档的简略标题。如果文档已修改，标题会包含星号 (\*)。 | (LPSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_SHORT\_TITLEW | 以 Unicode 字符串的形式检索文档的简略标题。如果文档已修改，标题会包含星号 (\*)。 | (LPWSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_SAVE\_AS\_TITLEA | 检索文档的完整路径，用 ANSI 字符串表示。如果文档未命名，则检索其名称，例如“无标题-1”。要检查文档是否未命名，请使用 EI\_GET\_UNTITLED。 | (LPSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_GET\_SAVE\_AS\_TITLEW | 检索文档的完整路径，用 Unicode 字符串表示。如果文档未命名，则检索其名称，例如“无标题-1”。要检查文档是否未命名，请使用 EI\_GET\_UNTITLED。 | (LPWSTR)szTitle<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_MOVE\_ORDER | 移动 iDoc 指定的文档的标签页。 | 指定从零开始的目标标签页索引。 | 不使用。 |
| EI\_CLOSE\_DOC | 关闭文档。如果文档已修改，EmEditor 会询问用户是否保存。如果该标签页的拆分窗口中有两个文档，则两个文档都会关闭。如果是最后一个文档，窗口也会关闭。 | 不使用。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功或被取消，返回 FALSE。 |
| EI\_SAVE\_DOC | 如果文档已修改且不是只读的，则保存文档。如果文档未命名，会出现 **另存为** 对话框。 | 不使用。 | 不使用。 |
| EI\_GET\_CURRENT\_FOLDER | 检索活动文档的文件夹。如果文档未命名，则检索配置的初始文件夹；如果没有初始文件夹，则检索空字符串。支持 Version 7.00 或之后的版本。 | (LPWSTR)szDir<br> 指定要检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。 | 不使用。 |
| EI\_IS\_LARGE\_DOC | 检索文档是否以基于磁盘的模式打开。在此模式下，EmEditor 将文本保留在磁盘上，以减少内存使用量。支持 Version 7.00 或之后的版本。 | 不使用。 | (BOOL)bLarge<br> 如果文档以基于磁盘的模式打开，则返回 TRUE，否则返回 FALSE。 |
| EI\_USE\_INI | 检索是否用 INI 文件，而不是注册表。支持 Version 8.00 或之后的版本。 | 不使用。 | (BOOL)bIni<br> 如果用 INI 文件，返回 TRUE；如果用注册表，返回 FALSE。 |
| EI\_GET\_LANGUAGE | 检索当前为用户界面所选的语言。支持 Version 8.00 或之后的版本。 | (LPWSTR)szFolder<br> 指定要检索语言文件夹完整路径的缓冲区。缓冲区必须是 MAX\_PATH 字符长度，包括终止空字符。如果只需要语言 ID，请指定 NULL。 | (UINT)nLangID<br> 返回当前所选的语言 ID。 |
| EI\_COMBINE\_HISTORY | 在指定 FALSE 之前，将之后的所有更改合并为一个撤消项目。请在第一次更改之前指定 TRUE，在最后一次更改之后指定 FALSE。支持 Version 9.00 或之后的版本。 | (BOOL)bCombine<br> 开始时为 TRUE，结束时为 FALSE。 | 不使用。 |
| EI\_GET\_BAR\_TEXT\_COLOR | 检索自定义分栏的文本颜色。支持 Version 9.00 或之后的版本。 | 不使用。 | (COLORREF)clrText<br> 返回文本颜色的 RGB 值。 |
| EI\_GET\_BAR\_BACK\_COLOR | 检索自定义分栏的背景颜色。支持 Version 9.00 或之后的版本。 | 不使用。 | (COLORREF)clrBack<br> 返回背景颜色的 RGB 值。 |
| EI\_GET\_RETURN\_TYPE | 检索指定行的换行方式。如果指定行是文档的最后一行，并且没有换行，那就检索前一行的换行方式。支持 Version 9.00 或之后的版本。 | (UINT\_PTR)yLogicalLine<br> 指定逻辑行的索引。 | (int)nReturnType<br> 返回 RETURN\_METHOD\_BOTH，RETURN\_METHOD\_CR\_ONLY，或 RETURN\_METHOD\_LF\_ONLY。如果该行是延续到下一行的很长的行，则返回 3；如果该行不存在，则返回 0。 |
| EI\_GET\_ACTIVE\_DOC | 检索活动文档的句柄。支持 Version 10.00 或之后的版本。 | 不使用。 | (HEEDOC)hDoc<br> 返回该文档的句柄。 |
| EI\_SET\_ACTIVE\_DOC | 激活一个文档。支持 Version 10.00 或之后的版本。 | (HEEDOC)hDoc<br>指定要被激活文档的句柄。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果不成功，返回 FALSE。 |
| EI\_GET\_SYNC\_SESSION | 如果文档处于比较或同步滚动模式，检索文档的会话 ID。支持 Version 10.00 或之后的版本。 | 不使用。 | (int)nSessionID<br> 如果文档处于比较或同步滚动模式，返回会话 ID。如果文档处于标准模式，返回 0。 |
| EI\_GET\_LOC\_DLL\_INSTANCE | 检索本地化资源 DLL 实例的句柄。支持 Version 10.00 或之后的版本。 | 不使用。 | (HINSTANCE)hinstLoc<br> 返回本地化资源 DLL 实例的句柄。 |
| EI\_GET\_RES\_DLL\_INSTANCE | 检索资源 DLL 实例的句柄。支持 Version 12.00 或之后的版本。 | 不使用。 | (HINSTANCE)hinstRes<br> 返回资源 DLL 实例的句柄。 |
| EI\_GET\_CMD\_LIST\_SIZE | 检索指定多项菜单命令中可用的项目数。支持 Version 13.00 或之后的版本。 | 多项菜单命令的第一个项目的 ID。 | (int)nCount<br>返回可用的项目数。 |
| EI\_GET\_DISCARD\_UNDO | 检索标志，指出是否要 EmEditor 丢弃撤消信息来提高替换，插入或删除的速度。支持 Version 14.4 或之后的版本。 | 不使用。 | (BOOL)bDiscardUndo<br>返回标志。 |
| EI\_SET\_DISCARD\_UNDO | 设置标志，指出是否要 EmEditor 丢弃撤消信息来提高替换，插入或删除的速度。支持 Version 14.4 或之后的版本。 | (BOOL)bDiscardUndo<br>标志。 | 不使用。 |
| EI\_GET\_HEADING\_LINES | 检索标题的行数（非滚动区域）。支持 Version 14.6 或之后的版本。 | 不使用。 | (int)nHeadingLines |
| EI\_SET\_HEADING\_LINES | 设置标题的行数（非滚动区域）。支持 Version 14.6 或之后的版本。 | (int)nHeadingLines<br> 0 到 MAX\_COL\_HEADINGS (8)。 | 不使用。 |
| EI\_GET\_NARROWING\_TOP | 检索仅编辑选定区域的首行（从零开始的逻辑行）。-1 表示未设置仅编辑选定区域。支持 Version 14.6 或之后的版本。 | 不使用。 | (int)nNarrowingTop |
| EI\_SET\_NARROWING\_TOP | 设置仅编辑选定区域的首行（从零开始的逻辑行）。-1 会禁用仅编辑选定区域模式。在快速查看模式下，此命令无效。支持 Version 14.6 或之后的版本。 | (int)nNarrowingTop | 不使用。 |
| EI\_GET\_NARROWING\_BOTTOM | 检索仅编辑选定区域的末端。该值是该区域最后一行的下一个逻辑行（从零开始）。-1 表示未设置仅编辑选定区域。支持 Version 14.6 或之后的版本。 | 不使用。 | (int)nNarrowingBottom |
| EI\_SET\_NARROWING\_BOTTOM | 设置仅编辑选定区域的末端。该值是该区域最后一行的下一个逻辑行（从零开始）。-1 会禁用仅编辑选定区域模式。在快速查看模式下，此命令无效。支持 Version 14.6 或之后的版本。 | (int)nNarrowingBottom | 不使用。 |
| EI\_SET\_HILITE\_FILTER | 使用上次使用的查找信息设置筛选。仅允许使用激活的文档。 | 不使用。 | 不使用。 |
| EI\_GET\_CSV | 检索当前 CSV 模式的索引，如果不是 CSV 模式，则返回 -1。支持 Version 15.2 或之后的版本。 | 不使用。 | (int)iCSV |
| EI\_GET\_PRINT\_PAGES | 检索当前所选打印机的页数。仅允许激活的文档。不支持快速查看模式。支持 Version 15.4 或之后的版本。 | (BOOL)bSelOnly<br>指定是否仅计算选区的页数。 | (int)nPages |
| EI\_GET\_COMBINE\_HISTORY | 检索能显示是否要在撤消记录中把下个变更与上一个变更合并为一个的标志。 | 不使用。 | (BOOL)bCombine |
| EI\_GET\_CELL\_MODE | 检索标志，显示选择模式是否是单元格选择模式。支持 Version 15.8 或之后的版本。 | 不使用。 | (BOOL)bCellMode |
| EI\_SET\_CELL\_MODE | 设置标志，显示选择模式是否是单元格选择模式。支持 Version 15.8 或之后的版本。 | (BOOL)bCellMode | 不使用。 |
| EI\_GET\_UNTITLED | 检索显示文档是否未命名的标志。 | 不使用。 | (BOOL)bUntitled |
| EI\_GET\_DPI | 检索当前监视器的 DPI 值。 | 不使用。 | (long)nDPI |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_ABOVE | 检索用筛选器匹配的行以上的可见行数。 | 不使用。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_ABOVE | 设置用筛选器匹配的行以上的可见行数。该值也会成为其他文档的默认值，并保存到设置中。在再次应用筛选器之前，屏幕上的行不会改变。 | (long)nLines<br> 0 到 MAX\_FILTER\_VISIBLE\_LINES\_ABOVE (20)。 | 不使用。 |
| EI\_GET\_FILTER\_VISIBLE\_LINES\_BELOW | 检索用筛选器匹配的行以下的可见行数。 | 不使用。 | (long)nLines |
| EI\_SET\_FILTER\_VISIBLE\_LINES\_BELOW | 设置用筛选器匹配的行以下的可见行数。该值也会成为其他文档的默认值，并保存到设置中。在再次应用筛选器之前，屏幕上的行不会改变。 | (long)nLines<br> 0 到 MAX\_FILTER\_VISIBLE\_LINES\_BELOW (20)。 | 不使用。 |
| EI\_GET\_DPI\_OPTIONS | 检索与显示器相关的选项。目前只支持 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED。当设置 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED 时，EmEditor 会在 DPI 变更时调整窗口的大小。支持 Version 16.3 或之后的版本。 | 不使用。 | (long)nFlags |
| EI\_SET\_DPI\_OPTIONS | 设置与显示器相关的选项。目前只支持 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED。当设置 DPI\_OPTIONS\_RESIZE\_WHEN\_DPI\_CHANGED 时，EmEditor 会在 DPI 变更时调整窗口的大小。支持 Version 16.3 或之后的版本。 | (long)nFlags | 不使用。 |
| EI\_GET\_REGISTERED\_NAME | 检索注册名称，显示在“关于”对话框中。 如果产品未注册，将检索空字符串。支持 Version 17.0 或之后的版本。 | (LPWSTR)szName<br>指定要检索字符串的缓冲区。 缓冲区必须为 MAX\_REG\_NAME 字符长度，包括终止 NULL 字符。 | 不使用。 |
| EI\_VALIDATE\_CSV | 验证 CSV 文档并输出错误，并可选择地调整分隔符位置。在快速查看模式下，不会检查各行。支持 Version 17.2 或之后的版本。 | (int)nFlags<br>你可以指定 VALIDATE\_ADJUST\_COLUMNS，VALIDATE\_QUIET，VALIDATE\_ADJUST\_VISIBLE\_ONLY，VALIDATE\_DETECT\_NL，VALIDATE\_QUIET\_IF\_NO\_ERROR，VALIDATE\_ADJUST\_ENLARGE\_ONLY，VALIDATE\_DETECT\_CSV，VALIDATE\_ASYNC 和 VALIDATE\_NO\_STATUS\_MSG 的组合。 | (int)nResults<br>返回值是 CSV\_ADJUSTED，CSV\_NL\_EMBEDDED，CSV\_ABORT，CSV\_INVALID\_QUOTES，CSV\_INCONSISTENT\_COLUMNS，CSV\_NOT\_CSV，CSV\_ASYNC\_SUCCESS 和 CSV\_ASYNC\_RUNNING 的组合。返回值为 0 表示没有错误。 |
| EI\_GET\_CLIENT\_RECT\_NO\_BARS | 检索编辑器视图的坐标，不包括滚动条和迷你地图占用的区域。支持 Version 17.2 或之后的版本。 | (RECT\*)pRect | 如果成功，返回 TRUE；如果失败，返回 FALSE。 |
| EI\_REFRESH\_COMMON\_SETTINGS | 加载常用设置并刷新 EmEditor 窗口。 | 不使用。 | 不使用。 |
| EI\_GET\_NEWLINE\_CODE | 检索文档中使用的换行字符码。 | 不使用。 | 返回 FLAG\_CR\_AND\_LF，FLAG\_CR\_ONLY，FLAG\_LF\_ONLY，或 FLAG\_NEWLINE\_MIXED。在快速查看模式下，在 EmEditor 读取完整个文件之前，返回 FLAG\_ABORT。 |
| EI\_GET\_MEMORY\_SIZE | 检索文档中使用的内存大小。可以在 **自定义** 对话框的 [**高级** 页面](../../dlg/customize/advanced/index) 上的 **内存大小** 文本框中指定默认值。 | 不使用。 | (long)nBits<br>以 2 的幂的指数返回内存大小。例如，27 表示 128 MB（2 的 27 次方字节）。 |
| EI\_SET\_MEMORY\_SIZE | 设置文档中使用的内存大小。可以在 **自定义** 对话框的 [**高级** 页面](../../dlg/customize/advanced/index) 上的 **内存大小** 文本框中指定默认值。 | (long)nBits<br>以 2 的幂的指数指定所需的内存大小。例如，27 表示 128 MB。 | 以 2 的幂的指数返回新的内存大小。如果文档已经使用大于指定大小的内存大小，则此值可能会大于指定的大小。 |
| EI\_GET\_BOOKMARK\_COUNT | 检索文档中的书签数。 | 不使用。 | 返回文档中的书签数。 |
| EI\_SYNC\_NOW | 触发 EmEditor 立即同步。 | (UINT)nFlags<br>你可以指定 SYNC\_FLAG\_SEND，SYNC\_FLAG\_RECEIVE，SYNC\_FLAG\_FORCE，和 SYNC\_FLAG\_REFRESH\_UI 的组合。 | 不使用。 |
| EI\_GET\_CHAR\_TYPE | 检索字符类型。支持 Version 19.1 或之后的版本。 | (LPCWSTR)pch | 返回字符类型。它可以是下列类型之一：<br>CHAR\_NULL，CHAR\_SPACE，CHAR\_MARK，CHAR\_ALPHANUMERIC，CHAR\_KANA ，CHAR\_KANA\_MARK ，CHAR\_DB\_SPACE，CHAR\_DB\_MARK，CHAR\_DB\_ALPHANUMERIC，CHAR\_DB\_HIRA，CHAR\_DB\_KATA，CHAR\_DB\_KANJI，CHAR\_DB\_KANA\_MARK，CHAR\_SECOND\_DB，CHAR\_HANGUL，CHAR\_DB\_HANGUL。 |
| EI\_FILE\_POS\_TO\_LOGICAL | 将文件位置转换为逻辑位置。支持 Version 20.1 或之后的版本。 | (FILE\_POS\_INFO\*)pFilePosInfo | 不使用。 |
| EI\_LOGICAL\_TO\_FILE\_POS | 将逻辑位置转换为文件位置。支持 Version 20.1 或之后的版本。 | (FILE\_POS\_INFO\*)pFilePosInfo | 不使用。 |
| EI\_CELL\_TO\_LOGICAL | 将单元格位置转换为逻辑位置。支持 Version 20.1 或之后的版本。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 不使用。 |
| EI\_LOGICAL\_TO\_CELL | 将逻辑位置转换为单元格位置。支持 Version 20.1 或之后的版本。 | (CELL\_LOGICAL\_INFO\*)pCellLogicalInfo | 不使用。 |
| EI\_IS\_VERY\_DARK | 检查系统是否支持深色模式，如果支持，则检查用户是否选择了极深色模式。支持 Version 20.5 或之后的版本。 | 不使用。 | 如果用户选择了极深色模式，则返回 TRUE；否则，返回 FALSE；如果系统不支持深色模式，则返回 NOT\_SUPPORTED。 |
| EI\_WM\_INITDIALOG | 在对话框过程中的 WM\_INITDIALOG 消息内调用，以支持极深色模式。支持 Version 20.5 或之后的版本。 | (HWND)hWnd | 不使用。 |
| EI\_WM\_CTLCOLOR | 在对话框过程中的 WM\_CTLCOLORDLG，WM\_CTLCOLORSTATIC，WM\_CTLCOLOREDIT，WM\_CTLCOLORBTN，以及 WM\_CTLCOLORLISTBOX 消息内调用，以支持极深色模式。支持 Version 20.5 或之后的版本。 | (WPARAM)wParam<br>你可以传递 WM\_CTLCOLORxxx 消息的 wParam。 | 如果选择了极深色模式，则返回画笔。你必须将此值传递给对话框过程的返回值。 |
| EI\_WM\_THEMECHANGED | 在对话框过程中的 WM\_THEMECHANGED 消息内调用，以支持极深色模式。支持 Version 20.5 或之后的版本。 | (HWND)hWnd | 不使用。 |
| EI\_INIT\_LISTVIEW | 初始化一个列表视图控件以支持极深色模式。支持 Version 20.5 或之后的版本。 | (HWND)hWnd | 不使用。 |
| EI\_GET\_VIEW\_FONT | 检索当前选择的编辑器字体的句柄。支持 Version 20.7 或之后的版本。 | 不使用。 | (HFONT)hFont |
| EI\_GET\_HIDE\_QUOTES | 检索一个标志，该标志指示在 CSV 单元格选择模式下是否启用了“隐藏引号”视图。支持 Version 20.7 或之后的版本。 | 不使用。 | (BOOL)bHideQuotes |
| EI\_SET\_HIDE\_QUOTES | 设置是否启用“隐藏引号”视图。TRUE 还会打开单元格选择模式；如果文档不处于 CSV 模式，则不起作用。FALSE 会恢复之前的选择模式。支持 Version 20.7 或之后的版本。 | (BOOL)bHideQuotes | 不使用。 |
| EI\_ENABLE\_WM\_CHAR | 内部使用。支持 Version 20.8 或之后的版本。 | 不使用。 | 内部使用。 |
| EI\_GET\_SYNC | 检索同步文件夹的路径。支持 Version 20.9 或之后的版本。 | (LPWSTR)szDir<br>指定用于检索字符串的缓冲区。缓冲区必须是 MAX\_PATH 字符长，包括终止的 NULL 字符。 | 返回 SYNC\_SETTINGS\_SEND，SYNC\_SETTINGS\_RECEIVE 和 SYNC\_VIA\_NETWORK\_FOLDER 的组合。在此计算机加入同步文件夹之前，不包括 SYNC\_SETTINGS\_SEND。如果未启用插件的同步、无法访问同步文件夹，或者 szDir 为 NULL，则返回 0。 |
| EI\_GET\_SPLIT | 检索拆分状态。支持 Version 21.4 或之后的版本。 | 不使用。 | 返回以下值之一：SPLIT\_NONE，SPLIT\_HORZ，SPLIT\_VERT，SPLIT\_BOTH，SPLIT\_2\_HORZ，或 SPLIT\_2\_VERT。 |
| EI\_GET\_SUM | 检索所选内容中包含的数字的总和以及个数。仅允许激活的文档。支持 Version 21.5 或之后的版本。 | (SUM\_INFO\*)pSumInfo<br>cbSize 成员必须设置为 sizeof(SUM\_INFO)。 | 如果 cbSize 有效并且存在活动视图，则返回 TRUE，否则返回 FALSE。如果无法计算总和，则其他成员不会更改。 |
| EI\_GET\_CONFIG | 检索所选的配置名称。支持 Version 21.8 或之后的版本。 | 指定指向缓冲区的指针以检索配置名称。缓冲区的长度必须为 MAX\_CONFIG\_NAME 个字符，包括终止 NULL 字符。 | 不使用。 |
| EI\_SET\_CONFIG | 更改为指定的配置。支持 Version 21.8 或之后的版本。 | 指定一个配置名称。 | (BOOL)bSuccess |
| EI\_SAVE\_FILE | 以指定的名称保存文档。之后，文档会使用此名称。要保存副本，请使用 [Editor\_DocSaveFileW](../macro/editor_docsavefilew) 并指定 bReplace = FALSE。支持 Version 21.8 或之后的版本。 | (LPCWSTR)pszFileName<br> 指定完整的文件路径名称。如果为 NULL，则会显示 **另存为** 对话框。 | (BOOL)bSuccess |
| EI\_INDEX\_TO\_DOC\_REAL | 将文档索引转换为文档句柄。与 EI\_INDEX\_TO\_DOC 不同，此命令计算在拆分窗口中唯一的单个文档。支持 Version 21.8 或之后的版本。 | 指定从零开始的文档索引。 | (HEEDOC)hDoc<br>返回文档的句柄；如果没有这样的文档，则返回 NULL。 |
| EI\_DOC\_TO\_INDEX\_REAL | 将文档句柄转换为文档索引。与 EI\_DOC\_TO\_INDEX 不同，此命令计算在拆分窗口中唯一的单个文档。支持 Version 21.8 或之后的版本。 | 指定文档的句柄。 | (int)nIndex<br>返回从零开始的文档索引；如果文档不在此框架窗口中，则返回 -1。 |
| EI\_GET\_TITLE | 检索用 EI\_SET\_TITLE 设置的标题。如果没有设置标题，则检索空字符串。要检索 EmEditor 显示的标题，请使用 EI\_GET\_FULL\_TITLEW 或 EI\_GET\_SHORT\_TITLEW。支持 Version 21.8 或之后的版本。 | (STRING\_BUF\*)pStringBuf<br> 指定指针指向一个检索标题的 [STRING\_BUF](../structure/string_buf) 结构。如果为 0，则返回值是所需的缓冲区大小。 | (size\_t)cch<br>如果 lParam 为 0，则返回所需的缓冲区大小（以字符为单位，包括终止空字符）。否则，不使用。 |
| EI\_SET\_TITLE | 设置当前文档的标题。标题可能包含由换行符 (\\n) 分隔的长标题和短标题。支持 Version 21.8 或之后的版本。 | (LPCWSTR)pszTitle<br> 指定一个新标题。空字符串会恢复通常的标题。请不要指定 NULL。 | (HRESULT)hr<br>如果失败，则返回负值。 |
| EI\_SET\_WEB | 设置网页浏览器的标志。支持 Version 23.0 或之后的版本。 | (UINT)nFlags<br> 指定 FLAG\_OPEN\_WEB，FLAG\_CLOSE\_WEB 和 FLAG\_FOCUS\_WEB 的组合。 | 不使用。 |
| EI\_OPEN\_WEB | 打开指定 URL 的网站。支持 Version 23.0 或之后的版本。 | (LPCWSTR)pszURL<br> 指定一个 URL。 | (BOOL)bSuccess<br> 如果成功，返回 TRUE；如果失败，返回 FALSE。 |
| EI\_GET\_MARKDOWN\_PREVIEW | 检索是否设置了 Markdown 设计视图。支持 Version 24.4 或之后的版本。 | 不使用。 | (BOOL)bMarkdownPreview<br> 如果为 TRUE，则是 Markdown 设计视图 |
| EI\_SET\_MARKDOWN\_PREVIEW | 设置表示是否使用 Markdown 设计视图的标志。这不会打开或关闭该视图。支持 Version 24.4 或之后的版本。 | (BOOL)bMarkdownPreview<br> 如果为 TRUE，则是 Markdown 设计视图 | 不使用。 |
| EI\_IS\_CHATAI\_INSTALLED | 检索是否安装了 ChatAI 插件。支持 Version 25.0 或之后的版本。 | 必须为 0。 | (BOOL)bInstalled<br>如果安装了 ChatAI 插件，则为 TRUE |
| EI\_RESET\_BOOKMARK | 清除文档中指定的书签或所有打开的文档中的所有书签。支持 Version 25.1 或之后的版本。 | (INT\_PTR)y<br> 指定要清除书签的逻辑行（从零开始），如果为 -1，则清除所有打开的文档中的所有书签。 | 不使用。 |
| EI\_BRING\_CUSTOM\_BAR\_TOP | 将指定的自定义分栏置于顶部。支持 Version 25.1 或之后的版本。 | (HWND)hwndClient<br>指定客户端窗口 | (int)iCustomBar<br>指定自定义分栏的位置，如果未找到则为 -1。 |
| EI\_GET\_FAST\_VIEW | 获取文档是否处于快速查看模式（仅限 EmEditor Professional 26.3 或更高版本）。支持 Version 26.3 或之后的版本。 | 不使用。 | (BOOL)bFastView<br> 如果文档处于快速查看模式，则为 TRUE。 |
| EI\_GET\_FAST\_VIEW\_DIFF\_PATH | 检索文件的快速查看模式差异文件的路径（仅限 EmEditor Professional 26.4 或更高版本）。如果找不到该文件的差异文件，则检索 **保存差异** 命令将要保存差异文件的路径。支持 Version 26.4 或之后的版本。 | (FAST\_VIEW\_DIFF\_PATH\_INFO\*)pInfo<br> 指定指向 [FAST\_VIEW\_DIFF\_PATH\_INFO](../structure/fast_view_diff_path_info) 结构的指针。 | (size\_t)cch<br> 路径的长度（以字符为单位，不包括终止 NULL 字符），如果失败则为 0。 |
| EI\_GET\_TOOLBAR\_ICON\_STYLE | 检索工具栏的图标样式（仅限 EmEditor Professional 26.5 或更高版本）。 | 不使用。 | (int)nStyle<br> 返回 TOOLBAR\_ICON\_STYLE\_CLASSIC (0) 或 TOOLBAR\_ICON\_STYLE\_MODERN (1)。较旧的版本返回 0。 |
| EI\_GET\_TOOLBAR\_TEXT\_COLOR | 检索工具栏的文本颜色，该颜色也是现代样式图像的颜色（仅限 EmEditor Professional 26.5 或更高版本）。支持 Version 26.5 或之后的版本。 | 不使用。 | (COLORREF)clrText<br> 返回文本颜色的 RGB 值。 |

`iDoc`

指定目标文档的标签页的索引。应当在 wParam 参数的高字处指定一个以 1 为基准的索引。如果该标签页的拆分窗口中有两个文档，则以活动文档为目标。如果 wParam 参数的高字处指定了 0，那么当前活动的文档就会成为目标文档。根据不同的 nCmd 而定，这个参数也有可能不被使用。如果是这个情况，那么 wParam 的高字必须是 0。

`lParam`

取决于指定的参数。

## 返回值

取决于指定的参数。

## 支持版本

支持 EmEditor 3.00 或之后的版本。 然而，iDoc 参数仅在 EmEditor 5.00 或之后的版本上支持。
