# Editor\_ViewToDev

把顯示指定位置的顯示坐標轉換為裝置 (用戶端) 坐標。您能直接用該內嵌函式或明確地傳送
[EE\_VIEW\_TO\_DEV](../message/ee_view_to_dev) 訊息。

```cpp
void Editor_ViewToDev( HWND hwnd, POINT_PTR* pptView, POINT_PTR* pptDev );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`pptView`

指標至一個指定要被轉換的顯示坐標的 [POINT\_PTR 結構](../structure/point_ptr)。

`pptDev`

指標至一個要接收轉換後的裝置坐標的 [POINT\_PTR 結構](../structure/point_ptr)。這個結構的 x 或 y 值可能會變為 LONG\_PTR\_MIN 或 LONG\_PTR\_MAX，當指定位置無效或指定位置離螢幕矩形太遠。

## 返回值

不使用返回值。

## 範例

以下範例會在游標位置顯示功能表。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptDev;
	Editor_GetCaretPos( hwndView, POS_VIEW, &ptView );
	Editor_ViewToDev( hwndView, &ptView, &ptDev );
	POINT pt = { (LONG)ptDev.x, (LONG)ptDev.y };
	ClientToScreen( hwndView, &pt );

	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, 1, L"Insert \"Yes\"" );
	AppendMenuW( hMenu, MF_STRING, 2, L"Insert \"No\"" );
	const UINT nCmd = TrackPopupMenu( hMenu, TPM_RETURNCMD, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCmd == 1 )  Editor_InsertW( hwndView, L"Yes" );
	if( nCmd == 2 )  Editor_InsertW( hwndView, L"No" );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。
