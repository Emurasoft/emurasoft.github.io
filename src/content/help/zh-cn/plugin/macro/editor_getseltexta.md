# Editor\_GetSelTextA

检索所选的 ANSI 文本。你能直接用该内联函数或明确地发送 [EE\_GET\_SEL\_TEXTA](../message/ee_get_sel_texta) 消息。

```cpp
UINT_PTR Editor_GetSelTextA( HWND hwnd, UINT_PTR nBufferSize, LPSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufferSize`

以字节为单位指定最大的字符数来复制到缓冲区，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。文本会用与文档编码对应的 ANSI 代码页进行转换；如果编码是 Unicode（包括 UTF-8），则使用系统 ANSI 代码页。代码页中没有的字符会丢失。要检索所有字符，请使用 Unicode 版本。

## 返回值

如果 `nBufferSize` 为零，返回值是接收文本所需的缓冲区大小（字节数）。如果 `nBufferSize` 为非零，不使用返回值。

如果没有选择任何内容，所需的大小是 0。缓冲区必须足够容纳整个文本。否则，它可能会接收到空字符串。
