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

指定要检索的文本的行号。

`pBuf`

指针指向将接收文本的缓冲区。

`cchBuf`

指定要复制到由 `pBuf` 参数指定的缓冲区的最大字符数。如果指定 0，则返回值是可以接收文本的缓冲区所需的大小（以字符为单位）。

`flags`

该参数的低位字是以下值的组合。

|     |     |
| --- | --- |
| FLAG\_LOGICAL | 通过逻辑坐标 `yLine` 指定 `yLine` 字段。 |
| FLAG\_WITH\_CRLF | 在文本中添加返回码。 |

该参数的高位字被忽略。目标文档由 `hDoc` 参数指定。

`byteCrLf`

不使用此参数。由于此参数是按值传递的，此重载无法检索该行的换行符。要检索换行符，请使用带有 [GET\_LINE\_INFO](../structure/get_line_info) 结构的重载，并在其 `flags` 成员中指定 FLAG\_LOGICAL 和 FLAG\_GET\_CRLF\_BYTE。

## 返回值

如果 `cchBuf` 为零，则返回值是以字符为单位的，可以接收文本的缓冲区所需的大小。如果 `cchBuf` 非零，则不使用返回值。
