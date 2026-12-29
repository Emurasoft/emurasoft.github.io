# Editor\_GetStatusW

以 Unicode 字符串的形式检索上次显示在状态栏上的消息。不会检索 EmEditor 在打开文件后显示的文件大小和行数。你能直接用该内联函数或明确地发送 [EE\_GET\_STATUSW 消息](../message/ee_get_statusw)。

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufSize`

用字符数指定缓冲区的大小，包括终止空字符。如果 `szStatus` 为空，你能指定 0。如果缓冲区大小不够， `szStatus` 不会检索任何字符串。

`szStatus`

指定要检索字符串的缓冲区。如果指定值为空 (NULL)，返回足以检索字符串的缓冲区大小。

## 返回值

返回检索字符串所需的缓冲区大小（字符数，包括终止空字符）。如果状态栏已隐藏，返回值为 0。

## 示例

下面的示例显示状态栏的文本。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[260] = { 0 };
	Editor_GetStatusW( hwndView, sz, _countof( sz ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
