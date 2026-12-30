# EE\_GET\_TEXTW

检索文档文本。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则文本会被截断为该长度。在快速查看模式下，不会检索这样的文档，返回值为 0。你可以显式发送此消息，或使用 [Editor\_GetTextW](../macro/editor_gettextw) 内联函数。

```cpp
EE_GET_TEXTW
wParam = (WPARAM) (UINT_PTR) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 参数

`nBufferSize`

缓冲区的容量，以 `WCHAR` 元素为单位计算，并包含用于终止空字符（null）的空间。

`szBuffer`

指向接收文档文本的缓冲区的指针。

## 返回值

如果 `nBufferSize` 为 0，返回所需的缓冲区大小（以 `WCHAR` 元素为单位），包括终止空字符。如果文档包含超过 `0x7fffffff` 个 UTF-16 代码单元，则返回值为 `0x80000000`（在快速查看模式下为 0）。

如果 `nBufferSize` 不为 0，返回复制到缓冲区的 `WCHAR` 元素数。该数字包括终止空字符，但在快速查看中不包括。复制的文本始终以空字符结尾，因此请使用 `wcslen()` 获取其长度。如果缓冲区太小，文本会被截断。在 Version 26.5.3 及更早的版本中，除了快速查看模式以外，此时返回值为 0，并且文本不完整。

如果发生错误，或者文档正在打开或保存，或者正在进行 CSV 验证，则返回 0。

## 支持版本

支持 EmEditor Professional v26.2.7 或之后的版本。
