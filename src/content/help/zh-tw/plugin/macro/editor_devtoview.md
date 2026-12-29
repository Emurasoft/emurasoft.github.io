# Editor\_DevToView

把指定位置的裝置 (用戶端) 座標轉換為顯示座標。您能直接用該內嵌函式或明確地傳送
[EE\_DEV\_TO\_VIEW](../message/ee_dev_to_view) 訊息。

```cpp
void Editor_DevToView( HWND hwnd, POINT_PTR* pptDev, POINT_PTR* pptView );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptDev`

指標指向一個指定要被轉換的裝置座標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptView`

指標指向一個 [POINT\_PTR 結構](../structure/point_ptr) 來接收轉換後的顯示座標。

## 返回值

不使用返回值。

## 範例

以下範例會顯示滑鼠指標下方的行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT pt;
	GetCursorPos( &pt );
	ScreenToClient( hwndView, &pt );
	POINT_PTR ptDev = { pt.x, pt.y };
	POINT_PTR ptView, ptLogical;
	Editor_DevToView( hwndView, &ptDev, &ptView );
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The mouse pointer is on line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
