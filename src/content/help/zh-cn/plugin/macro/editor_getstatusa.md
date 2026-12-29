# Editor\_GetStatusA

以 ANSI 字符串的形式检索上次显示在状态栏上的消息。不会检索 EmEditor 在打开文件后显示的文件大小和行数。你能直接用该内联函数或明确地发送 [EE\_GET\_STATUSA 消息](../message/ee_get_statusa)。

```cpp
UINT_PTR Editor_GetStatusA( HWND hwnd, LPCSTR szStatus, UINT_PTR nBufSize );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`nBufSize`

用字节数指定检索字符串的缓冲区的大小，包括终止空字符。如果 `szStatus` 为 NULL，必须指定 0。如果缓冲区大小不够，返回值是 0，并且缓冲区的内容无效。

`szStatus`

指定来接收字符串的缓冲区。如果指定值为空 (NULL)，会返回足够用来检索字符串的缓冲区大小。

## 返回值

如果 `szStatus` 为 NULL，返回足以检索字符串的缓冲区大小（以字节为单位，包括终止空字符）。否则，返回复制的字节数（包括终止空字符）；如果缓冲区大小不够，则返回 0。
