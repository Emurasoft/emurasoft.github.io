# Editor\_GetLineW

检索指定行的 Unicode 文本。你能直接用该内联函数或明确地发送
[EE\_GET\_LINEW](../message/ee_get_linew) 消息。

```cpp
UINT_PTR Editor_GetLineW( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPWSTR szString );
UINT_PTR Editor_GetLineW( HWND hwnd, HEEDOC hDoc, UINT_PTR yLine, LPWSTR pBuf, UINT_PTR cchBuf, UINT flags, BYTE byteCrLf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGetLineInfo`

指针指向 [GET\_LINE\_INFO](../structure/get_line_info) 结构。

`szString`

指针指向会接收文本的缓冲区。

`hDoc`

指定目标文档的句柄。

`yLine`

指定要检索的文本的行号（从零开始）。该行必须存在。

`pBuf`

指针指向将接收文本的缓冲区。

`cchBuf`

指定要复制到由 `pBuf` 参数指定的缓冲区的最大字符数。如果指定 0，则返回值是可以接收文本的缓冲区所需的大小（以字符为单位）。

`flags`

该参数的低位字是以下值的组合。

| 值 | 含义 |
| --- | --- |
| FLAG\_LOGICAL | 指定 `yLine` 参数使用逻辑坐标。如果未指定，则使用显示坐标。 |
| FLAG\_WITH\_CRLF | 在文本中添加该行的换行符。在 Version 26.5.3 及更早的版本中，如果未指定 FLAG\_LOGICAL，文档的最后一行也会添加 CR+LF。 |

该参数的高位字被忽略。目标文档由 `hDoc` 参数指定。

`byteCrLf`

不使用此参数。由于此参数是按值传递的，此重载无法检索该行的换行符。要检索换行符，请使用带有 [GET\_LINE\_INFO](../structure/get_line_info) 结构的重载，并在其 `flags` 成员中指定 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE。

## 返回值

如果 `cchBuf` 为零，则返回值是以字符为单位的，可以接收文本的缓冲区所需的大小。如果 `cchBuf` 非零，则不使用返回值。

## 示例

下面的示例计算文档中空行的数量。插件的行号从 0 开始。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nEmpty = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<WCHAR> buf;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // 缓冲区的大小
		buf.resize( gli.cch + 1 );
		buf[0] = L'\0';
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( buf[0] == L'\0' )  nEmpty++;
	}

	WCHAR sz[80];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

此代码用于替换[你的第一个插件 (教程)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函数。
