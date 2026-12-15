# EE\_GET\_UNICODE\_NAME

检索指定字符或字符串的 Unicode 名。你能明确地发送该消息或用 [Editor\_GetUnicodeName 内联函数](../macro/editor_getunicodename)。

```cpp
EE_GET_UNICODE_NAME
wParam = (WPARAM)(UNICODE_NAME_INFO*)pUNI;
lParam = 0;
```

## 参数

`pUNI`

指定指针指向 [UNICODE\_NAME\_INFO 结构](../structure/unicode_name_info)。

## 返回值

如果 UNICODE\_NAME\_INFO 结构的 `cchBuf` 字段是零，那返回值则是用字符数表示的一个会接收文本的缓冲区的必需大小。否则，返回值是复制到缓冲区的字符数，不包括终止空字符。

如果 `cbSize` 字段不是 `sizeof(UNICODE_NAME_INFO)`，或者 `pstrSrc` 字段为 NULL，返回值是 0。

## 版本

支持 EmEditor Professional 19.1 或之后的版本。
