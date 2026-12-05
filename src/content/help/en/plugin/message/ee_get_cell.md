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

If _pGetCellInfo->cch_ is zero, the return value is the required
size, in characters, for a buffer that can receive the text. If _pGetLineInfo->cch_ is not zero, the
return value is not used. If _pGetCellInfo->iColumn_ is -1, the return value is the number of columns.
