# 查找合适的方法 (教程)

以下各表列出了常见操作所使用的方法或属性。

## 文本

| 要执行的操作 | 使用 |
| --- | --- |
| 读取或替换所选文本 | [`document.selection.Text`](../selection/selection_text) |
| 读取全部文本 | [`document.Text`](../document/text) |
| 读取一行 | [`document.GetLine`](../document/getline) |
| 获取行数 | [`document.GetLines`](../document/getlines) |
| 在光标处插入文本 | [`document.write`](../document/document_write) 或 [`document.writeln`](../document/document_writeln) |
| 获取光标的位置 | [`GetActivePointX`](../selection/selection_getactivepointx) 和 [`GetActivePointY`](../selection/selection_getactivepointy) |
| 移动光标或选择文本 | [`SetActivePoint`](../selection/selection_setactivepoint) |
| 查找或替换文本 | [`Find`](../selection/selection_find) 和 [`Replace`](../selection/selection_replace) |
| 一次查找或替换多个单词 | [`BatchFind`](../selection/batch_find) 和 [`BatchReplace`](../selection/batch_replace) |
| 用正则表达式测试字符串 | [`editor.regex`](../editor/regex) |
| 对行进行排序，或删除重复的行 | [`document.Sort`](../document/sort) 和 [`document.DeleteDuplicates`](../document/delete_duplicates) |
| 只显示部分行 | [`document.Filter`](../document/filter) 或 [`document.filters`](../document/filters) |
| 添加行号或其他编号 | [`document.Numbering`](../document/numbering) |

## CSV

| 要执行的操作 | 使用 |
| --- | --- |
| 获取列数（不处于 CSV 模式时为 0） | [`document.GetColumns`](../document/getcolumns) |
| 读取或更改单元格 | [`GetCell`](../document/getcell) 和 [`SetCell`](../document/setcell) |
| 读取或更改列 | [`GetColumn`](../document/getcolumn) 和 [`SetColumn`](../document/setcolumn) |
| 添加、移动或删除列 | [`InsertColumn`](../document/insertcolumn)、[`MoveColumn`](../document/movecolumn) 和 [`DeleteColumn`](../document/delete_column) |
| 合并两个 CSV 文档 | [`editor.Join`](../editor/join) |
| 创建数据透视表 | [`document.PivotTable`](../document/pivot_table) |

## 文档和文件

| 要执行的操作 | 使用 |
| --- | --- |
| 打开文件或新建文档 | [`editor.OpenFile`](../editor/editor_openfile) 和 [`editor.NewFile`](../editor/editor_newfile) |
| 保存文档 | [`document.Save`](../document/document_save) |
| 获取文档的名称或路径 | [`document.Name`](../document/document_name) 和 [`document.FullName`](../document/document_fullname) |
| 处理所有打开的文档 | [`editor.Documents`](../editor/editor_documents) |
| 比较两个文档 | [`editor.Compare`](../editor/compare) |
| 在多个文件中查找或替换文本 | [`editor.FindInFiles`](../editor/editor_findinfiles) 和 [`editor.ReplaceInFiles`](../editor/editor_replaceinfiles) |
| 让用户选择文件 | [`editor.FileDialog`](../editor/filedialog) |

## 其他

| 要执行的操作 | 使用 |
| --- | --- |
| 显示消息或提问 | [`alert`](../window/window_alert)、[`confirm`](../window/window_confirm) 和 [`prompt`](../window/window_prompt) |
| 在状态栏上显示结果 | [`status`](../window/window_status) |
| 显示菜单 | [`CreatePopupMenu`](../window/createpopupmenu) |
| 运行 EmEditor 的任何命令 | [`editor.ExecuteCommandByID`](../editor/editor_executecommandbyid) |
| 运行其他程序 | [`shell.Run`](../shell/run) |
| 读取或更改设置 | [`document.Config`](../document/config) |

## 如果找不到合适的方法

[录制宏](tutorial_record)，同时手动执行该操作，然后查看宏中的代码。如果该操作是一个命令，可以在[命令参考](../../cmd/index)中该命令的页面上找到它的 ID。请参阅[运行 EmEditor 的命令 (教程)](tutorial_command)。
