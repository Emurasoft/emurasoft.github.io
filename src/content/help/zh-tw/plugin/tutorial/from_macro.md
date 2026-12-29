# 從巨集到外掛程式 (教學)

如果您熟悉 EmEditor 的巨集，就已經瞭解外掛程式的大部分功能。本頁以巨集和外掛程式完成同一項工作，並列出與巨集物件的成員對應的函式。 {{win}}

## 以兩種方式完成同一項工作

此巨集會為文件的行加上編號，並將結果寫入新文件。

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

以下外掛程式的作用相同。`GetLine` 函式位於[實用的輔助函式 (教學)](helpers)頁面。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		str += std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );   // m_hWnd 是框架：現在使用中的文件是新文件
}
```

## 不同之處

| 巨集 | 外掛程式 |
| --- | --- |
| 行和欄從 1 開始。 | 行和欄從 0 開始。 |
| `document` 是使用中的文件。 | 每個函式的第一個參數是視窗：檢視 `hwndView` 或框架 `m_hWnd`。如果切換到其他文件，請使用 `m_hWnd`，因為它一律表示使用中的文件。 |
| 字串可以是任何長度。 | 請先取得大小，再將足夠大的緩衝區傳遞給函式。 |
| `document.write` 會插入文字，就像使用者輸入一樣。 | 使用 `true` 呼叫 `Editor_InsertStringW`，會將文字的換行字元變更為文件的換行字元。 |
| 發生錯誤時，巨集會停止並顯示訊息。 | 函式會傳回 FALSE、0 或 -1。程式碼中的錯誤可能會導致 EmEditor 關閉。請參閱[可靠的外掛程式 (教學)](reliable)。 |
| 執行最後一行之後就會結束。 | 會保持載入狀態，並且也會收到[事件](events)。 |

## 成員和函式

| 巨集 | 外掛程式 |
| --- | --- |
| [`document.write`](../../macro/document/document_write) | [`Editor_InsertStringW`](../macro/editor_insertstringw) |
| [`document.Text`](../../macro/document/text) | [`Editor_GetTextW`](../macro/editor_gettextw) |
| [`document.GetLine`](../../macro/document/getline) | [`Editor_GetLineW`](../macro/editor_getlinew) |
| [`document.GetLines`](../../macro/document/getlines) | [`Editor_GetLines`](../macro/editor_getlines) |
| [`document.selection.Text`](../../macro/selection/selection_text) | [`Editor_GetSelTextW`](../macro/editor_getseltextw), [`Editor_InsertW`](../macro/editor_insertw) |
| [`document.selection.SetActivePoint`](../../macro/selection/selection_setactivepoint) | [`Editor_SetCaretPosEx`](../macro/editor_setcaretposex) |
| [`document.selection.GetActivePointX`](../../macro/selection/selection_getactivepointx) | [`Editor_GetCaretPos`](../macro/editor_getcaretpos) |
| [`document.selection.GetTopPointX`](../../macro/selection/selection_gettoppointx) | [`Editor_GetSelStart`](../macro/editor_getselstart) |
| [`document.selection.Find`](../../macro/selection/selection_find) | [`Editor_FindW`](../macro/editor_findw) |
| [`document.selection.Replace`](../../macro/selection/selection_replace) | [`Editor_FindReplace`](../macro/editor_findreplace) |
| [`document.FullName`](../../macro/document/document_fullname) | [`Editor_Info`](../macro/editor_info) 的 `EI_GET_FILE_NAME_EX` |
| [`document.Saved`](../../macro/document/document_saved) | [`Editor_GetModified`](../macro/editor_getmodified), [`Editor_SetModified`](../macro/editor_setmodified) (意義相反) |
| [`document.Save`](../../macro/document/document_save) | [`Editor_SaveFileW`](../macro/editor_savefilew) |
| [`document.ConfigName`](../../macro/document/document_configname) | [`Editor_GetConfigW`](../macro/editor_getconfigw), [`Editor_SetConfigW`](../macro/editor_setconfigw) |
| [`document.Config`](../../macro/document/config) | [`CCustomizeInfo`](../structure/customize_info)。請參閱[EmEditor 的設定 (教學)](editor_settings)。 |
| [`document.GetCell`](../../macro/document/getcell), [`document.SetCell`](../../macro/document/setcell) | [`Editor_GetCell`](../macro/editor_getcell), [`Editor_SetCell`](../macro/editor_setcell) |
| [`editor.NewFile`](../../macro/editor/editor_newfile) | [`Editor_ExecCommand`](../macro/editor_execcommand) 的 `EEID_FILE_NEW` |
| [`editor.OpenFile`](../../macro/editor/editor_openfile) | [`Editor_LoadFileW`](../macro/editor_loadfilew) |
| [`editor.ExecuteCommandByID`](../../macro/editor/editor_executecommandbyid) | [`Editor_ExecCommand`](../macro/editor_execcommand) (使用相同的 [ID](../cmdid/index)) |
| [`editor.ExecutePlugin`](../../macro/editor/editor_executeplugin) | [`Editor_ExecPlugin`](../macro/editor_execplugin) |
| [`status`](../../macro/window/window_status) | [`Editor_SetStatusW`](../macro/editor_setstatusw) |
| [`OutputBar.writeln`](../../macro/output_bar/writeln) | [`Editor_OutputString`](../macro/editor_outputstring) |
| [`Redraw`](../../macro/window/window_redraw) | [`Editor_Redraw`](../macro/editor_redraw) |
| [`CombineHistory`](../../macro/window/combine_history) | [`Editor_Info`](../macro/editor_info) 的 `EI_COMBINE_HISTORY` |
| [`alert`](../../macro/window/window_alert), [`confirm`](../../macro/window/window_confirm) | Windows 的 `MessageBoxW` |
| [`prompt`](../../macro/window/window_prompt) | 對話方塊。請參閱[屬性的對話方塊 (教學)](dialog)。 |
| [`CreatePopupMenu`](../../macro/window/createpopupmenu) | Windows 的 `CreatePopupMenu` 和 `TrackPopupMenu`。請參閱[詢問使用者 (教學)](ask_user)。 |
| `setTimeout` | Windows 的 `SetTimer` 或 `EVENT_IDLE` 事件 |

[尋找合適的函式](find_function)會依用途列出更多函式。

## 將一部分保留為巨集

您不需要重寫所有內容。[`Editor_RunMacro`](../macro/editor_runmacro) 可以從外掛程式執行巨集，[`Editor_ExecCommand`](../macro/editor_execcommand) 可以執行 EmEditor 的任何命令。

## 另請參閱

- [外掛程式還是巨集？](../plugin_or_macro)
- [您的第一個外掛程式 (教學)](first_plugin)
- [尋找合適的函式](find_function)
