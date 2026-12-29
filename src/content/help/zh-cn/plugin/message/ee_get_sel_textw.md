# EE\_GET\_SEL\_TEXTW

检索所选的 Unicode 文本。你能明确地发送该消息或用 [Editor\_GetSelTextW](../macro/editor_getseltextw) 内联函数。

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 参数

`nBufferSize`

以字符数指定要复制到缓冲区的最大大小，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。缓冲区必须足够大，能够容纳整个文本。否则，文本会不完整。

## 返回值

如果 `nBufferSize` 为零，返回值是接收文本所需的缓冲区大小（字符数）。如果 `nBufferSize` 为非零，不使用返回值。所需的大小可能大于实际需要的大小，例如换行符仅为 LF 时。要检索文本的长度，请使用 [Editor\_GetSelLength](../macro/editor_getsellength)，或者在检索文本之后使用 `wcslen`。如果没有选择任何内容，所需的大小为 1。在快速查看模式下，如果所选字符超过 67,108,864 个，返回值为 0。

如果存在多个选区，所有选区的文本会连接在一起。如果勾选了 [**复制多个选区时总是插入换行符** 复选框](../../dlg/customize/edit/index)，每个选区的文本后面都会添加一个换行符。
