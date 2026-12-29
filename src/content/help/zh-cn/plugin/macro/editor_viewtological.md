# Editor\_ViewToLogical

把一个指定位置的显示坐标转换为逻辑坐标。你能直接用该内联函数或明确地发送
[EE\_VIEW\_TO\_LOGICAL](../message/ee_view_to_logical)
消息。

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptView`

指针指向一个用来指定要转换的显示坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

`pptLogical`

指针指向一个要接收转换后的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。

## 示例

下面的示例显示位于窗口顶部的逻辑行。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
