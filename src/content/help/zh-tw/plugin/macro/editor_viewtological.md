# Editor\_ViewToLogical

把一個指定位置的顯示座標轉換為邏輯座標。您能直接用該內嵌函式或明確地傳送
[EE\_VIEW\_TO\_LOGICAL](../message/ee_view_to_logical)
訊息。

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptView`

指標指向一個用來指定要轉換的顯示座標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptLogical`

指標指向一個要接收轉換後的邏輯座標的 [POINT\_PTR 結構](../structure/point_ptr)。

## 返回值

不使用返回值。

## 範例

以下範例會顯示視窗頂端的邏輯行。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptLogical;
	Editor_GetScrollPos( hwndView, &ptView );
	ptView.x = 0;
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The first visible line is line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
