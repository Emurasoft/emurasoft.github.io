# Editor\_GetWord

检索光标位置处的一个单词。你能直接用该内联函数或明确地发送 [EE\_GET\_WORD](../message/ee_get_word) 消息。

```cpp
UINT_PTR Editor_GetWord( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufferSize`

用字符数指定复制到缓冲区的最大字符数，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。

## 返回值

返回值是接收文本所需的缓冲区大小（字符数，包括终止空字符）。如果 `nBufferSize` 小于此大小，缓冲区不会接收到整个单词，并且可能为空。在 Version 26.5.3 及更早的版本中，如果在快速查看模式下选择了文本，则检索的是所选文本，而不是单词。

## 示例

下面的示例显示光标处的单词。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetWord( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有单词
	std::vector<WCHAR> buf( nSize );
	Editor_GetWord( hwndView, nSize, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 10.00 或之后的版本。
