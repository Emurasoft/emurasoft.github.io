# Editor\_GetLineA

在指定行检索 ANSI 文本。你能直接用该内联函数或明确地发送 [EE\_GET\_LINEA](../message/ee_get_linea) 消息。

```cpp
UINT_PTR Editor_GetLineA( HWND hwnd, GET_LINE_INFO* pGetLineInfo, LPSTR szString );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pGetLineInfo`

指针指向 [GET\_LINE\_INFO](../structure/get_line_info) 结构。

`szString`

指针指向会接收文本的缓冲区。

## 返回值

如果 _pGetLineInfo->cch_ 为零，必须要有以字节为单位的返回值来表示接收文本的缓冲区。如果 _pGetLineInfo->cch_ 非零，不使用返回值。
