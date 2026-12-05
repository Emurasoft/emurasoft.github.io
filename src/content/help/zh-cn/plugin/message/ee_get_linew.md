# EE\_GET\_LINEW

检索指定行的 Unicode 文本。你能明确地发送该消息或用
[Editor\_GetLineW](../macro/editor_getlinew) 内联函数。

```cpp
EE_GET_LINEW
wParam = (WPARAM) (GET_LINE_INFO*) pGetLineInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## 参数

`pGetLineInfo`

指针指向 [GET\_LINE\_INFO](../structure/get_line_info) 结构。

`szString`

指针指向会接收文本的缓冲区。

## 返回值

如果 _pGetLineInfo->cch_ 为零，必须要有返回值字节数来表示接收文本的缓冲区。如果 _pGetLineInfo->cch_ 非零，不使用返回值。
