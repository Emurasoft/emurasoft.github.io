# Editor\_GetSelTextW

检索所选的 Unicode 文本。你能直接用该内联函数或明确地发送 [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) 消息。

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufferSize`

用单词数指定最大字符数来复制到缓冲区，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。

## 返回值

如果 `nBufferSize` 为零，那以字节为单位的返回值是一个会接收文本的缓冲区的必需大小。如果 `nBufferSize` 为非零，不使用返回值。

## 示例

下面的示例将所选文本转换为字符串，并去掉两端的空格和制表符。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 没有选择任何内容
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	StrTrimW( buf.data(), L" \t" );
	Editor_InsertW( hwndView, buf.data() );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
