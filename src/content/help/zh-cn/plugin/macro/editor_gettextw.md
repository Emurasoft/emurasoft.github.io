# Editor_GetTextW

检索文档文本。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则文本会被截断为该长度。在快速查看模式下，不会检索这样的文档，返回值为 0。你可以使用此内联函数，或显式发送 [EE\_GET\_TEXTW](../message/ee_get_textw) 消息。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 的视图或框架窗口句柄。

`nBufferSize`

缓冲区容量（以 `WCHAR` 元素计），包括用于终止空字符的空间。

`szBuffer`

指向接收文档文本的缓冲区的指针。

## 返回值

如果 `nBufferSize` 为 0，返回所需的缓冲区大小（以 `WCHAR` 元素为单位），包括终止空字符。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则返回值为 `0x80000000`（在快速查看模式下为 0）。

如果 `nBufferSize` 不为 0，返回复制到缓冲区的 `WCHAR` 元素数。该数字包括终止空字符，但在快速查看中不包括。复制的文本始终以空字符结尾，因此请使用 `wcslen()` 获取其长度。如果缓冲区太小，文本会被截断。在 Version 26.5.3 及更早的版本中，除了快速查看模式以外，此时返回值为 0，并且文本不完整。

如果发生错误，或者文档正在打开或保存，或者正在进行 CSV 验证，则返回 0。

## 示例

下面的示例获取文档的文本，并显示字符数。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 先获取缓冲区的大小。该大小包括终止空字符。
	const UINT_PTR nSize = Editor_GetTextW( hwndView, 0, NULL );
	if( nSize == 0 )  return;
	std::vector<WCHAR> buf( nSize );
	if( Editor_GetTextW( hwndView, nSize, buf.data() ) == 0 )  return;

	WCHAR sz[80];
	swprintf_s( sz, L"The document has %Iu characters, including newlines.", wcslen( buf.data() ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor Professional v26.2.7 或之后的版本。
