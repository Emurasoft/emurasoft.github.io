# Editor\_DevToView

将指定位置的设备（客户端）坐标转换为显示坐标。你能直接用该内联函数或明确地发送
[EE\_DEV\_TO\_VIEW](../message/ee_dev_to_view) 消息。

```cpp
void Editor_DevToView( HWND hwnd, POINT_PTR* pptDev, POINT_PTR* pptView );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptDev`

指针指向一个指定要被转换的设备坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

`pptView`

指针指向一个 [POINT\_PTR 结构](../structure/point_ptr) 来接收转换后的显示坐标。

## 返回值

不使用返回值。

## 示例

下面的示例显示鼠标指针下方的行。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
