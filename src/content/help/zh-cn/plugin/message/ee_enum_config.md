# EE\_ENUM\_CONFIG

列举可用的配置。你能明确地发送该消息或用 [Editor\_EnumConfig](../macro/editor_enumconfig) 内联函数。

```cpp
EE_ENUM_CONFIG
wParam = (WPARAM) (size_t) cchBuf;
lParam = (LPARAM) (LPWSTR) pBuf;
```

## 参数

`cchBuf`

用字符数指定缓冲区大小。要注意的是两个空字符会被添加到配置列表末尾。如果指定的数值为 0，该消息会返回检索配置列表的必需大小。

`pBuf`

指定指针指向缓冲区来检索配置列表。在这个缓冲区内，由一个空字符分隔的可用的配置列表会被检索。两个空字符会被添加到配置列表末尾。如果 `cchBuf` 为 0，`pBuf` 可以是 NULL。

## 返回值

返回值是检索配置列表的必需大小。

## 支持版本

支持 EmEditor 6.00 或之后的版本。
