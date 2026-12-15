# Editor\_GetCell

Retrieves the Unicode text on the specified cell. You can use this inline function or explicitly send the
[EE\_GET\_CELL](../message/ee_get_cell) message.

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGetCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required
size, in characters, for a buffer that can receive the text, whether _pGetCellInfo->cch_ is zero or not. If _pGetCellInfo->iColumn_ is -1, the return value is the number of columns, or 0 if the document is not in CSV mode.
