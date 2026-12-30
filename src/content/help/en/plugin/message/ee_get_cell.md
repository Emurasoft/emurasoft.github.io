# EE\_GET\_CELL

Retrieves the Unicode text on the specified cell. You can send this message
explicitly or use the
[Editor\_GetCell](../macro/editor_getcell) inline function.

```cpp
EE_GET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## Parameters

`pGetCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required
size, in characters, for a buffer that can receive the text, whether _pGetCellInfo->cch_ is zero or not. If _pGetCellInfo->iColumn_ is -1, the return value is the number of columns, or 0 if the document is not in CSV mode. If the line or the column does not exist, the return value is 0. In Fast View mode, only the columns that have been displayed so far are counted, and other columns cannot be retrieved. If the buffer is too small, the text is truncated. In Version 26.5.3 and earlier, the text is empty in this case if CELL\_INCLUDE\_QUOTES or CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER is specified.

## Version

Supported on Version 14.7 or later.
