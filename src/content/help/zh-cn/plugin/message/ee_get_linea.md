# EE\_GET\_LINEA

在指定行检索 ANSI 文本。你能明确地发送该消息或用 [Editor\_GetLineA](../macro/editor_getlinea) 内联函数。

```cpp
EE_GET_LINEA
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPSTR) szString;
```

## 参数

`pGetLineInfo`

指定指针指向
[GET\_LINE\_INFO](../structure/get_line_info)
结构。

`szString`

指针指向会接收文本的缓冲区。文本会用与文档编码对应的 ANSI 代码页进行转换；如果编码是 Unicode（包括 UTF-8），则使用系统 ANSI 代码页。代码页中没有的字符会丢失。要检索所有字符，请使用 Unicode 版本。

## 返回值

如果 _pGetLineInfo->cch_ 为零，返回值是接收文本所需的缓冲区大小（字节数）。如果 _pGetLineInfo->cch_ 非零，不使用返回值。

缓冲区必须足够容纳整行。否则，文本不会以 NULL 字符结尾。
