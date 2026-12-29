# Editor\_GetRedraw

檢索在 EmEditor 中允許或禁止重繪變更的旗標。您能直接用該內嵌函式或明確地傳送
[EE\_GET\_REDRAW](../message/ee_get_redraw) 訊息。

```cpp
BOOL Editor_GetRedraw( HWND hwnd );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

## 返回值

如果會重繪變更，返回值為 TRUE。如果不重繪變更，返回值為 FALSE。

## 範例

以下範例只會在尚未停止重新繪製時將其停止，並在最後恢復為先前的狀態。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bRedraw = Editor_GetRedraw( hwndView );
	if( bRedraw )  Editor_Redraw( hwndView, FALSE );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_ExecCommand( hwndView, EEID_MAKE_UPPER );
	if( bRedraw )  Editor_Redraw( hwndView, TRUE );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 5.00 或之後的版本。
