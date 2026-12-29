# ACTIVE\_STRING\_INFO

用于 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 消息。

```cpp
typedef struct _ACTIVE_STRING_INFO {
	UINT cbSize;
	LPWSTR pBuf;
	UINT cchBuf;
	UINT nFlags;
} ACTIVE_STRING_INFO;
```

## 成员

`cbSize`

以字节为单位的数据结构大小。在发送 [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) 消息之前，把这个成员设为 sizeof( ACTIVE\_STRING\_INFO )。

`pBuf`

指定要接收活动字符串的缓冲区。

`cchBuf`

用字符数指定缓冲区大小。如果缓冲区太小，它会接收到空字符串。

`nFlags`

目前不使用。

## 版本

支持 EmEditor Professional 16.9 或之后的版本。
