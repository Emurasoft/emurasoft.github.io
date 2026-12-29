# Editor\_ViewToDev

把显示指定位置的显示坐标转换为设备（客户端）坐标。你能直接用该内联函数或明确地发送
[EE\_VIEW\_TO\_DEV](../message/ee_view_to_dev) 消息。

```cpp
void Editor_ViewToDev( HWND hwnd, POINT_PTR* pptView, POINT_PTR* pptDev );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptView`

指针指向一个指定要被转换的显示坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

`pptDev`

指针指向一个要接收转换后的设备坐标的 [POINT\_PTR 结构](../structure/point_ptr)。这个结构的 x 或 y 值可能会变为 LONG\_PTR\_MIN 或 LONG\_PTR\_MAX，当指定位置无效或指定位置离屏幕矩形太远。

## 返回值

不使用返回值。

## 示例

下面的示例在光标处显示菜单。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
