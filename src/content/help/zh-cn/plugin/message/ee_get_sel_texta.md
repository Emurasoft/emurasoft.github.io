# EE\_GET\_SEL\_TEXTA

检索所选的 ANSI 文本。你能明确地发送该消息或用 [Editor\_GetSelTextA](../macro/editor_getseltexta) 内联函数。

```cpp
EE_GET_SEL_TEXTA
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPSTR) szBuffer;
```

## 参数

`nBufferSize`

以字节数指定要复制到缓冲区的最大大小，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。文本会用与文档编码对应的 ANSI 代码页进行转换；如果编码是 Unicode（包括 UTF-8），则使用系统 ANSI 代码页。代码页中没有的字符会丢失。要检索所有字符，请使用 Unicode 版本。

## 返回值

如果 `nBufferSize` 为零，返回值是接收文本所需的缓冲区大小（字节数）。如果 `nBufferSize` 为非零，不使用返回值。

如果没有选择任何内容，所需的大小是 0。缓冲区必须足够容纳整个文本。否则，它可能会接收到空字符串。
