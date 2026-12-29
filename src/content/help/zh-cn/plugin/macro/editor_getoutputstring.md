# Editor\_GetOutputString

检索输出栏中的文本。你能直接用该内联函数或明确地发送 [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string)
消息。

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`cchBuf`

用字符数指定缓冲区大小，包括终止空字符。

`pBuf`

指定指针指向接收文本的缓冲区。

## 返回值

如果 `cchBuf` 为 0 或 `pBuf` 为 NULL，返回值是接收文本所需的缓冲区大小（字符数，包括终止空字符）。否则，返回值是已复制的字符数（包括终止空字符）。如果输出栏尚未创建，返回值是 0。

## 示例

下面的示例将输出栏的文本插入到文档中。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT cch = Editor_GetOutputString( hwndView, 0, NULL );
	if( cch <= 1 )  return;   // 输出栏为空或尚未打开过
	std::vector<WCHAR> buf( cch );
	Editor_GetOutputString( hwndView, cch, buf.data() );
	Editor_InsertW( hwndView, buf.data() );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
