# EE\_GET\_WORD

检索光标位置处的一个单词。你能明确地发送该消息或用 [Editor\_GetWord](../macro/editor_getword) 内联函数。

```cpp
EE_GET_WORD
wParam = (WPARAM) (UINT) nBufferSize;
lParam = (LPARAM) (LPWSTR) szBuffer;
```

## 参数

`nBufferSize`

用字符数指定复制到缓冲区的最大字符数，包括空字符。

`szBuffer`

指针指向会接收文本的缓冲区。

## 返回值

返回值是接收文本所需的缓冲区大小（字符数，包括终止空字符）。如果 `nBufferSize` 小于此大小，缓冲区不会接收到整个单词，并且可能为空。在 Version 26.5.3 及更早的版本中，如果在快速查看模式下选择了文本，则检索的是所选文本，而不是单词。

## 支持版本

支持 EmEditor 10.00 或之后的版本。
