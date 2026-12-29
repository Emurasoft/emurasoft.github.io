# Editor\_GetClip

在剪贴板记录中的指定位置处检索文本。你能直接用该内联函数或明确地发送 [EE\_CLIP\_HISTORY](../message/ee_clip_history)
消息。

```cpp
UINT Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pszBuf`

指定接收文本的缓冲区。

`cchBuf`

用字符数指定缓冲区大小，包括终止空字符。如果为 0，则只返回所需的大小，并且 `pszBuf` 可以为 NULL。如果缓冲区太小，无法容纳剪贴板记录中的项，则不会复制文本。

`iPos`

指定剪贴板记录中的位置。如果指定 (UINT)-1，那么实际的剪贴板内容会被检索而不是剪贴板记录中的内容。如果剪贴板记录为空，返回值为 -1。

`pnFlags`

指针指向一个变量，该变量会被实际的剪贴板格式填充。此指针不能为 NULL。该变量也会作为输入被读取，因此请在调用前初始化它：指定 0，或指定 CI\_FLAG\_HTML 以检索剪贴板记录中文本的 HTML 格式。

| 值 | 含义 |
| --- | --- |
| SEL\_TYPE\_CHAR | 剪贴板格式是标准文本。 |
| SEL\_TYPE\_LINE | 剪贴板格式是文本行。 |
| SEL\_TYPE\_BOX | 剪贴板格式是文本的垂直选区。 |
| SEL\_TYPE\_CELL | 剪贴板格式是 CSV 文档的单元格。 |

## 返回值

返回值是 pszBuf 缓冲区大小， 用包括终止空字符在内的需要接收文本的字符数表示。如果消息不成功，返回值是 -1。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
