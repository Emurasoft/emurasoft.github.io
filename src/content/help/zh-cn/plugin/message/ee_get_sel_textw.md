# EE\_GET\_SEL\_TEXTW

检索被选取的 Unicode 文本。你能明确地发送该消息或用 [Editor\_GetSelTextW](../macro/editor_getseltextw) 内联函数。

```cpp
EE_GET_SEL_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 参数

`nBufferSize`

用单词数指定最大字符数来复制到缓冲区，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。

## 返回值

如果 `nBufferSize` 为零，那返回值是用字节数表示的一个会接收文本的缓冲区的必需大小。如果 `nBufferSize` 为非零，不使用返回值。
