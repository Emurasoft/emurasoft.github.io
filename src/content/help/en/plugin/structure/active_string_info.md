# ACTIVE\_STRING\_INFO

Used by [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) message.

```cpp
typedef struct _ACTIVE_STRING_INFO {
	UINT cbSize;
	LPWSTR pBuf;
	UINT cchBuf;
	UINT nFlags;
} ACTIVE_STRING_INFO;
```

## Members

`cbSize`

Size of this data structure, in bytes. Set this member to sizeof( ACTIVE\_STRING\_INFO ) before sending the [EE\_GET\_ACTIVE\_STRING](../message/ee_get_active_string) message.

`pBuf`

Specifies the buffer to receive the active string.

`cchBuf`

Specifies the size of the buffer in characters. If the buffer is too small, it receives an empty string.

`nFlags`

Currently not used.

## Version

Supported on Version 16.9 or later.
