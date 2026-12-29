# Editor\_SetModified

變更文字的修改狀態。您能直接用該內嵌函式或明確地傳送 [EE\_SET\_MODIFIED](../message/ee_set_modified) 訊息。

```cpp
void Editor_SetModified( HWND hwnd, BOOL bModified );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`bModified`

TRUE，把狀態變更為修改過，或 FALSE，把狀態變更為未經修改。

## 返回值

不使用返回值。

## 範例

以下範例會在文件的開頭插入一行，但不變更修改狀態。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_InsertW( hwndView, L"-- For review only --\r\n" );
	Editor_SetModified( hwndView, bModified );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
