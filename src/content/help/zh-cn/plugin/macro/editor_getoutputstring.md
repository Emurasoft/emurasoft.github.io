# Editor\_GetOutputString

检索输出栏中的文本。你能直接用该内联函数或明确地发送 [EE\_GET\_OUTPUT\_STRING](../message/ee_get_output_string)
消息。

```cpp
UINT Editor_GetOutputString( HWND hwnd, UINT cchBuf, LPWSTR pBuf );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`cchBuf`

用字符数指定缓冲区大小，包括终止空字符。

`pBuf`

指定指针指向接收文本的缓冲区。

## 返回值

返回值是用来接收文本的以字符为单位的缓冲区大小，包括终止空字符。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
