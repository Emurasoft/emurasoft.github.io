# UNICODE\_NAME\_INFO

用于 [EE\_GET\_UNICODE\_NAME 消息](../message/ee_get_unicode_name)。

```cpp
typedef struct _UNICODE_NAME_INFO {
	UINT cbSize;
	int cchBuf;
	LPWSTR pBuf;
	LPCWSTR pstrSrc;
	int cchSrc;
} UNICODE_NAME_INFO;
```

## 字段

`cbSize`

指定这个结构的大小，sizeof( UNICODE\_NAME\_INFO )。

`cchBuf`

以字符为单位指定缓冲区大小，包括终止空字符。

`pBuf`

指定指针指向的能检索 Unicode 名的缓冲区。

`pstrSrc`

指定源字符或字符串。

`cchSrc`

指定在 `pstrSrc` 中指定的字符数。如果指定 -1，`pstrSrc` 必须以 null 结尾，并使用其长度。

## 版本

支持 EmEditor Professional 19.1 或之后的版本。
