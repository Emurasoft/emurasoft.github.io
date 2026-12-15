# EE\_GET\_SEL\_TEXTW

检索被选取的 Unicode 文本。你能明确地发送该消息或用 [Editor\_GetSelTextW](../macro/editor_getseltextw) 内联函数。

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 参数

`nBufferSize`

以字符数指定要复制到缓冲区的最大大小，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。

## 返回值

如果 `nBufferSize` 为零，返回值是接收文本所需的缓冲区大小（字符数）。如果 `nBufferSize` 为非零，不使用返回值。
