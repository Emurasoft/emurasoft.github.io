# Editor\_GetPageSize

检索页面大小。你能直接用该内联函数或明确地发送
[EE\_GET\_PAGE\_SIZE](../message/ee_get_page_size)
消息。

```cpp
void Editor_GetPageSize( HWND hwnd, SIZE_PTR* psizePage );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`psizePage`

指针指向一个会接收页面大小的 [SIZE\_PTR 结构](../structure/size_ptr)。页面大小是一组由在当前 EmEditor 窗口大小中可以显示的行数以及列数构成的数字。

## 返回值

不使用返回值。

## 示例

下面的示例显示窗口中可以容纳的行数。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	SIZE_PTR size;
	Editor_GetPageSize( hwndView, &size );
	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines and %Id columns fit in the window.", size.cy, size.cx );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
