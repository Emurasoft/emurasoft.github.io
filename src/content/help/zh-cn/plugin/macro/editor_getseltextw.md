# Editor\_GetSelTextW

检索所选的 Unicode 文本。你能直接用该内联函数或明确地发送 [EE\_GET\_SEL\_TEXTW](../message/ee_get_sel_textw) 消息。

```cpp
UINT_PTR Editor_GetSelTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufferSize`

以 WCHAR 为单位指定要复制到缓冲区的最大字符数，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。缓冲区必须足够大，能够容纳整个文本。否则，文本会不完整。

## 返回值

如果 `nBufferSize` 为零，返回值是接收文本所需的缓冲区大小（以 WCHAR 为单位）。如果 `nBufferSize` 为非零，不使用返回值。所需的大小可能大于实际需要的大小，例如换行符仅为 LF 时。要检索文本的长度，请使用 [Editor\_GetSelLength](editor_getsellength)，或者在检索文本之后使用 `wcslen`。如果没有选择任何内容，所需的大小为 1。在快速查看模式下，如果所选字符超过 67,108,864 个，返回值为 0。

如果存在多个选区，所有选区的文本会连接在一起。如果勾选了 [**复制多个选区时总是插入换行符** 复选框](../../dlg/customize/edit/index)，每个选区的文本后面都会添加一个换行符。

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
