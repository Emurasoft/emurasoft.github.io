# EE\_GET\_COLUMN

Retrieves a column of text in CSV mode. You can send this message explicitly or use the
[Editor\_GetColumn](../macro/editor_getcolumn) inline function.

```cpp
EE_GET_COLUMN
wParam = (WPARAM) 0;
lParam = (LPARAM) (COLUMN_STRUCT*) pColumnStruct;
```

## Parameters

`pColumnStruct`

Pointer to the [COLUMN\_STRUCT](../structure/column_struct) structure.

## Return Values

The return value is the size of the buffer including the terminating NULL in characters needed to retrieve the text if succeeded, or negative if failed. The return value can be larger than the exact size to retrieve the text. In Fast View mode, only the columns that have been displayed so far can be retrieved, and the message also fails if the text is longer than 67,108,864 characters. In Version 26.5.3 and earlier, an empty string is returned for other columns instead of an error.

## Version

Supported on Version 16.8 or later.
