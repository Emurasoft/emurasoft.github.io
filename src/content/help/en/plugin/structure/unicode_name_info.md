# UNICODE\_NAME\_INFO

Used by
[EE\_GET\_UNICODE\_NAME message](../message/ee_get_unicode_name).

```cpp
typedef struct _UNICODE_NAME_INFO {
	UINT cbSize;
	int cchBuf;
	LPWSTR pBuf;
	LPCWSTR pstrSrc;
	int cchSrc;
} UNICODE_NAME_INFO;
```

## Fields

`cbSize`

Specifies sizeof( UNICODE\_NAME\_INFO ).

`cchBuf`

Specifies the size of the buffer in characters including the terminating NULL.

`pBuf`

Specifies the pointer to the buffer to retrieve the Unicode name.

`pstrSrc`

Specifies the source character or string.

`cchSrc`

Specifies the number of characters specified in `pstrSrc`. If -1 is specified, `pstrSrc` must be null-terminated, and its length is used.

## Version

Supported on Version 19.1 or later.
