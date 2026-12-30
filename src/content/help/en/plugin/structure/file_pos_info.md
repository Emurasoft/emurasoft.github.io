# FILE\_POS\_INFO

Used by [EE\_INFO message](../message/ee_info) with EI\_FILE\_POS\_TO\_LOGICAL and EI\_LOGICAL\_TO\_FILE\_POS.

```cpp
typedef struct _FILE_POS_INFO
{
	INT64 nFilePos;
	POINT_PTR ptLogical;
} FILE_POS_INFO;
```

## Fields

`nFilePos`

Specifies the position in the file, in bytes in the encoding of the document, when used with EI\_FILE\_POS\_TO\_LOGICAL. Receives the position in the file when used with EI\_LOGICAL\_TO\_FILE\_POS. It receives -1 if the position cannot be determined.

`ptLogical`

Receives the logical position when used with EI\_FILE\_POS\_TO\_LOGICAL. It receives { -1, -1 } if the file position is outside of the text. Specifies the logical position when used with EI\_LOGICAL\_TO\_FILE\_POS. In Fast View mode, a file position outside of the text is adjusted to the beginning or the end of the text, and { 0, 0 } is received if the position has not been indexed yet.

## Version

Supported on Version 20.1 or later.
