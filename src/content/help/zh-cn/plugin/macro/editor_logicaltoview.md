# Editor\_LogicalToView

把逻辑坐标转换为显示坐标。你能直接用该内联函数或明确地发送 [EE\_LOGICAL\_TO\_VIEW](../message/ee_logical_to_view) 消息。

```cpp
void Editor_LogicalToView( HWND hwnd, POINT_PTR* pptLogical, POINT_PTR* pptView );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pptLogical`

指针指向一个指定要被转换的逻辑坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

`pptView`

指针指向一个要接收转换后的显示坐标的 [POINT\_PTR 结构](../structure/point_ptr)。

## 返回值

不使用返回值。

## 示例

下面的示例分别以逻辑坐标和显示坐标显示光标所在的行。如果有自动换行的行，两者会不同。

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

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
