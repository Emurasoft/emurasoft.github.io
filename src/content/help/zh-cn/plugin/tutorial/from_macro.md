# 从宏到插件 (教程)

如果你熟悉 EmEditor 的宏，就已经了解插件的大部分功能。本页分别用宏和插件完成同一项任务，并列出与宏对象的成员对应的函数。 {{win}}

## 用两种方法完成同一项任务

下面的宏为文档的各行加上编号，并将其写入新文档。

```js
#language = "V8"
const nLines = document.GetLines();
let str = "";
for (let y = 1; y <= nLines; y++) {
  str += `${y}: ${document.GetLine(y)}\r\n`;
}
editor.NewFile();
document.write(str);
```

下面的插件执行相同的操作。函数 `GetLine` 的代码在[实用的辅助函数 (教程)](helpers)中。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		str += std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );   // m_hWnd 是框架窗口：现在新文档是活动文档
}
```

## 不同之处

| 宏 | 插件 |
| --- | --- |
| 行和列从 1 开始。 | 行和列从 0 开始。 |
| `document` 是活动文档。 | 每个函数的第一个参数是窗口：视图 `hwndView` 或框架窗口 `m_hWnd`。如果切换到其他文档，请使用 `m_hWnd`，因为它始终表示活动文档。 |
| 字符串可以是任何长度。 | 先获取所需的大小，然后将足够大的缓冲区传递给函数。 |
| `document.write` 会像用户键入一样插入文本。 | 将 `Editor_InsertStringW` 的参数指定为 `true` 时，文本的换行符会更改为文档的换行符。 |
| 发生错误时，宏会停止并显示消息。 | 函数返回 FALSE、0 或 -1。代码中的错误可能会导致 EmEditor 关闭。请参阅[编写可靠的插件 (教程)](reliable)。 |
| 运行完最后一行后结束。 | 始终保持加载状态，并且还会接收[事件](events)。 |

## 成员和函数

| 宏 | 插件 |
| --- | --- |
| [`document.write`](../../macro/document/document_write) | [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| [`document.Text`](../../macro/document/text) | [`Editor_GetTextW`](../macro/editor_gettextw) |
| [`document.GetLine`](../../macro/document/getline) | [`Editor_GetLineW`](../macro/editor_getlinew) |
| [`document.GetLines`](../../macro/document/getlines) | [`Editor_GetLines`](../macro/editor_getlines) |
| [`document.selection.Text`](../../macro/selection/selection_text) | [`Editor_GetSelTextW`](../macro/editor_getseltextw)、[`Editor_InsertW`](../macro/editor_insertw) |
| [`document.selection.SetActivePoint`](../../macro/selection/selection_setactivepoint) | [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| [`document.selection.GetActivePointX`](../../macro/selection/selection_getactivepointx) | [`Editor_GetCaretPos`](../macro/editor_getcaretpos) |
| [`document.selection.GetTopPointX`](../../macro/selection/selection_gettoppointx) | [`Editor_GetSelStart`](../macro/editor_getselstart) |
| [`document.selection.Find`](../../macro/selection/selection_find) | [`Editor_FindW`](../macro/editor_findw) |
| [`document.selection.Replace`](../../macro/selection/selection_replace) | [`Editor_FindReplace`](../macro/editor_findreplace) |
| [`document.FullName`](../../macro/document/document_fullname) | [`Editor_Info`](../macro/editor_info) 和 `EI_GET_FILE_NAME_EX` |
| [`document.Saved`](../../macro/document/document_saved) | [`Editor_GetModified`](../macro/editor_getmodified)、[`Editor_SetModified`](../macro/editor_setmodified)（含义相反） |
| [`document.Save`](../../macro/document/document_save) | [`Editor_SaveFileW`](../macro/editor_savefilew) |
| [`document.ConfigName`](../../macro/document/document_configname) | [`Editor_GetConfigW`](../macro/editor_getconfigw)、[`Editor_SetConfigW`](../macro/editor_setconfigw) |
| [`document.Config`](../../macro/document/config) | [`CCustomizeInfo`](../structure/customize_info)。请参阅[EmEditor 的设置 (教程)](editor_settings)。 |
| [`document.GetCell`](../../macro/document/getcell)、[`document.SetCell`](../../macro/document/setcell) | [`Editor_GetCell`](../macro/editor_getcell)、[`Editor_SetCell`](../macro/editor_setcell) |
| [`editor.NewFile`](../../macro/editor/editor_newfile) | [`Editor_ExecCommand`](../macro/editor_execcommand) 和 `EEID_FILE_NEW` |
| [`editor.OpenFile`](../../macro/editor/editor_openfile) | [`Editor_LoadFileW`](../macro/editor_loadfilew) |
| [`editor.ExecuteCommandByID`](../../macro/editor/editor_executecommandbyid) | [`Editor_ExecCommand`](../macro/editor_execcommand) 和相同的 [ID](../cmdid/index) |
| [`editor.ExecutePlugin`](../../macro/editor/editor_executeplugin) | [`Editor_ExecPlugin`](../macro/editor_execplugin) |
| [`status`](../../macro/window/window_status) | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| [`OutputBar.writeln`](../../macro/output_bar/writeln) | [`Editor_OutputString`](../macro/editor_outputstring) |
| [`Redraw`](../../macro/window/window_redraw) | [`Editor_Redraw`](../macro/editor_redraw) |
| [`CombineHistory`](../../macro/window/combine_history) | [`Editor_Info`](../macro/editor_info) 和 `EI_COMBINE_HISTORY` |
| [`alert`](../../macro/window/window_alert)、[`confirm`](../../macro/window/window_confirm) | Windows 的 `MessageBoxW` |
| [`prompt`](../../macro/window/window_prompt) | 对话框。请参阅[属性对话框 (教程)](dialog)。 |
| [`CreatePopupMenu`](../../macro/window/createpopupmenu) | Windows 的 `CreatePopupMenu` 和 `TrackPopupMenu`。请参阅[询问用户 (教程)](ask_user)。 |
| `setTimeout` | Windows 的 `SetTimer`，或事件 `EVENT_IDLE` |

[查找合适的函数](find_function)按任务列出了更多函数。

## 将一部分保留为宏

不必全部重新编写。[`Editor_RunMacro`](../macro/editor_runmacro) 可以从插件中运行宏，[`Editor_ExecCommand`](../macro/editor_execcommand) 可以运行 EmEditor 的任何命令。

## 另请参阅

- [插件还是宏？](../plugin_or_macro)
- [你的第一个插件 (教程)](first_plugin)
- [查找合适的函数](find_function)
