# EE\_GET\_STATUSA

以 ANSI 字符串的形式检索上次显示在状态栏上的消息。不会检索 EmEditor 在打开文件后显示的文件大小和行数。你能明确地发送该消息或用 [Editor\_GetStatusA 内联函数](../macro/editor_getstatusa)。

```cpp
EE_GET_STATUSA
wParam = nBufLen;
lParam = (LPARAM) (LPSTR) szMessage;
```

## 参数

`nBufLen`

用字节数指定检索字符串的缓冲区的大小，包括终止空字符。如果 `szMessage` 为 NULL，必须指定 0。如果缓冲区大小不够，返回值是 0，并且缓冲区的内容无效。

`szMessage`

指定要检索字符串的缓冲区。如果指定的是空 (NULL)，返回足以检索字符串的缓冲区大小。

## 返回值

如果 `szMessage` 为 NULL，返回足以检索字符串的缓冲区大小（以字节为单位，包括终止空字符）。否则，返回复制的字节数（包括终止空字符）；如果缓冲区大小不够，则返回 0。
