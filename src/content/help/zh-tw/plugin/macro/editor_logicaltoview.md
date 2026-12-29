# Editor\_LogicalToView

把邏輯座標轉換為顯示座標。您能直接用該內嵌函式或明確地傳送 [EE\_LOGICAL\_TO\_VIEW](../message/ee_logical_to_view) 訊息。

```cpp
void Editor_LogicalToView( HWND hwnd, POINT_PTR* pptLogical, POINT_PTR* pptView );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptLogical`

指標指向一個指定要被轉換的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指標指向一個要接收轉換後的顯示座標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。

## 範例

以下範例會以邏輯座標和顯示座標顯示游標所在的行。如果有換行顯示的行，兩者會有所不同。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptLogical, ptView;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptLogical );
	Editor_LogicalToView( hwndView, &ptLogical, &ptView );
	WCHAR sz[80];
	swprintf_s( sz, L"Logical line: %Id, display line: %Id", ptLogical.y + 1, ptView.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
