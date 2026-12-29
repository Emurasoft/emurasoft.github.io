# Editor\_GetMargin

检索边距大小。你能直接用该内联函数或明确地发送 [EE\_GET\_MARGIN](../message/ee_get_margin)
消息。

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

## 返回值

返回当前所选的边距大小。如果标准行边距大小以及引用行边距大小不同，更大的边距值会被返回。如果换行方式是按窗口大小换行，返回值取决于当前窗口大小。

如果不自动换行，返回值不是边距。它取决于到目前为止显示过的最宽的行。

## 示例

下面的示例显示自动换行的字符数。请在自动换行时使用。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"The margin is %Iu characters.", Editor_GetMargin( hwndView ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
