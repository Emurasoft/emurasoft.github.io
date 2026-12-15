# Editor\_SetCell

Sets the text on the specified cell. You can use this inline function or explicitly send the
[EE\_SET\_CELL](../message/ee_set_cell) message.

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Specifies a string to set.

## Return Values

The return value is 0 or positive if succeeded, or negative if failed.
