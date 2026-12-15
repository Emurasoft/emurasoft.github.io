# EE\_GET\_UNICODE\_NAME

Retrieves the Unicode name of the specified character or string. You can send this message explicitly or use the [Editor\_GetUnicodeName inline function](../macro/editor_getunicodename).

```cpp
EE_GET_UNICODE_NAME
wParam = (WPARAM)(UNICODE_NAME_INFO*)pUNI;
lParam = 0;
```

## Parameters

`pUNI`

Specifies the pointer to the [UNICODE\_NAME\_INFO structure](../structure/unicode_name_info).

## Return Values

If `cchBuf` field of the UNICODE\_NAME\_INFO structure is zero, the return value is the required size, in characters,
for a buffer that can receive the text. Otherwise, the return value is the number of characters copied to the buffer, not including the terminating null character.

The return value is 0 if the `cbSize` field is not `sizeof(UNICODE_NAME_INFO)` or the `pstrSrc` field is NULL.

## Version

Supported on Version 19.1 or later.
