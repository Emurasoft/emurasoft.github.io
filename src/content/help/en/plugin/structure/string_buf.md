# STRING\_BUF

Used by [EE\_INFO message](../message/ee_info).

```cpp
typedef struct _STRING_BUF {
	LPWSTR pBuf;
	UINT cchBuf;
} STRING_BUF;
```

## Members

`pBuf`

Specifies a buffer to retrieve a string.

`cchBuf`

Specifies the size of the buffer in characters.

## Version

Supported on Version 20.6 or later.
