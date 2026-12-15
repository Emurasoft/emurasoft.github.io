# Editor_GetTextW

检索文档文本。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则文本会被截断为该长度。你可以使用此内联函数，或显式发送 [EE_GET_TEXTW](../message/ee_get_textw) 消息。

```cpp
UINT_PTR Editor_GetTextW( HWND hwnd, UINT_PTR nBufferSize, LPWSTR szBuffer );
```

## 参数

`hwnd`

指定 EmEditor 的视图或框架窗口句柄。

`nBufferSize`

缓冲区容量（以 `WCHAR` 元素计），包括用于终止空字符的空间。

`szBuffer`

指向接收文档文本的缓冲区的指针。

## 返回值

如果 `nBufferSize` 为 0，返回所需的缓冲区大小（以 `WCHAR` 元素为单位），包括终止空字符。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则返回值为 `0x80000000`。

如果 `nBufferSize` 不为 0，返回复制到缓冲区的 `WCHAR` 元素数，不包括终止空字符。

如果发生错误，或者文档正在打开或保存，或者正在进行 CSV 验证，则返回 0。
