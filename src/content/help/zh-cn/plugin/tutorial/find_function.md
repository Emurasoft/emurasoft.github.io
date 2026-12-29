# 查找合适的函数

本页按任务列出插件参考中的函数。 {{win}}

## 文本

| 任务 | 函数 |
| --- | --- |
| 在光标处插入文本 | [`Editor_InsertW`](../macro/editor_insertw)、[`Editor_InsertStringW`](../macro/editor_insertstringw) |
| 读取所选文本 | [`Editor_GetSelTextW`](../macro/editor_getseltextw) |
| 读取整个文本 | [`Editor_GetTextW`](../macro/editor_gettextw) |
| 读取一行 | [`Editor_GetLineW`](../macro/editor_getlinew) |
| 读取光标处的单词 | [`Editor_GetWord`](../macro/editor_getword) |
| 获取行数 | [`Editor_GetLines`](../macro/editor_getlines) |
| 更改大小写或转换字符 | [`Editor_Convert`](../macro/editor_convert) |
| 插入编号 | [`Editor_Numbering`](../macro/editor_numbering) |
| 对行进行排序 | [`Editor_Sort`](../macro/editor_sort) |
| 删除重复行或为其添加书签 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 读取或添加剪贴板历史记录中的文本 | [`Editor_GetClip`](../macro/editor_getclip)、[`Editor_InsertClip`](../macro/editor_insertclip) |

## 光标和选区

| 任务 | 函数 |
| --- | --- |
| 读取光标位置或移动光标 | [`Editor_GetCaretPos`](../macro/editor_getcaretpos)、[`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| 读取选区的起点和终点 | [`Editor_GetSelStart`](../macro/editor_getselstart)、[`Editor_GetSelEnd`](../macro/editor_getselend) |
| 选择文本的一部分 | [`Editor_SetSelView`](../macro/editor_setselview)、[`Editor_SetSelLength`](../macro/editor_setsellength) |
| 读取多个选区 | [`Editor_GetMultiSel`](../macro/editor_getmultisel) |
| 滚动 | [`Editor_SetScrollPosEx`](../macro/editor_setscrollposex) |
| 转换位置 | [`Editor_LogicalToView`](../macro/editor_logicaltoview)、[`Editor_LogicalToSerial`](../macro/editor_logicaltoserial) |

## 搜索

| 任务 | 函数 |
| --- | --- |
| 查找下一个匹配项 | [`Editor_FindW`](../macro/editor_findw) |
| 替换匹配项或计算其数量 | [`Editor_FindReplace`](../macro/editor_findreplace) |
| 一次替换多个字符串 | [`Editor_BatchFindReplace`](../macro/editor_batchfindreplace) |
| 在文件中查找或替换 | [`Editor_FindInFiles`](../macro/editor_findinfiles)、[`Editor_ReplaceInFiles`](../macro/editor_replaceinfiles) |
| 用正则表达式检查字符串 | [`Editor_MatchRegex`](../macro/editor_matchregex)、[`Editor_FindRegex`](../macro/editor_findregex) |
| 只显示部分行 | [`Editor_Filter`](../macro/editor_filter) |

## CSV

| 任务 | 函数 |
| --- | --- |
| 读取或写入单元格 | [`Editor_GetCell`](../macro/editor_getcell)、[`Editor_SetCell`](../macro/editor_setcell) |
| 读取或写入列 | [`Editor_GetColumn`](../macro/editor_getcolumn)、[`Editor_SetColumn`](../macro/editor_setcolumn) |
| 移动、删除或合并列 | [`Editor_EditColumn`](../macro/editor_editcolumn)、[`Editor_RearrangeColumns`](../macro/editor_rearrangecolumns) |
| 拆分列 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 联接两个文档 | [`Editor_Join`](../macro/editor_join) |
| 创建数据透视表 | [`Editor_PivotTable`](../macro/editor_pivottable)、[`Editor_Unpivot`](../macro/editor_unpivot) |
| 更改 CSV 格式 | [`Editor_ConvertCsv`](../macro/editor_convertcsv) |

## 文档和设置

| 任务 | 函数 |
| --- | --- |
| 打开或保存文件 | [`Editor_LoadFileW`](../macro/editor_loadfilew)、[`Editor_SaveFileW`](../macro/editor_savefilew) |
| 读取路径、编码和其他信息 | [`Editor_Info`](../macro/editor_info)、[`Editor_DocInfoEx`](../macro/editor_docinfoex) |
| 比较两个文档 | [`Editor_Compare`](../macro/editor_compare) |
| 读取或更改配置 | [`Editor_GetConfigW`](../macro/editor_getconfigw)、[`Editor_SetConfigW`](../macro/editor_setconfigw) |
| 读取或更改配置的属性 | [`CCustomizeInfo`](../structure/customize_info) |
| 保存插件的设置 | [`Editor_RegSetValue`](../macro/editor_regsetvalue)，或[框架](../framework/index) |
| 编辑不是文件的文本 | [`Editor_EditTemp`](../macro/editor_edittemp) |

## 窗口和消息

| 任务 | 函数 |
| --- | --- |
| 在状态栏上显示文本 | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| 写入输出栏 | [`Editor_OutputString`](../macro/editor_outputstring) |
| 运行程序并显示其输出 | [`Editor_OutputProcess`](../macro/editor_outputprocess) |
| 显示工具提示 | [`Editor_ShowTip`](../macro/editor_showtip) |
| 打开分栏 | [`Editor_CustomBarOpen`](../macro/editor_custombaropen) |
| 打开工具栏 | [`Editor_ToolbarOpen`](../macro/editor_toolbaropen) |
| 运行命令、宏或其他插件 | [`Editor_ExecCommand`](../macro/editor_execcommand)、[`Editor_RunMacro`](../macro/editor_runmacro)、[`Editor_ExecPlugin`](../macro/editor_execplugin) |

## 另请参阅

- [内联函数](../macro/index)
- [消息](../message/index)
- [从宏到插件 (教程)](from_macro)
- [处理选区 (教程)](selections)
- [对表格进行排序和筛选 (教程)](table)
