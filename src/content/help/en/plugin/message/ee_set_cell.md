# EE\_SET\_CELL

Sets the text on the specified cell. You can send this message explicitly or use the
[Editor\_SetCell](../macro/editor_setcell) inline function.

```cpp
EE_SET_CELL
wParam = (WPARAM) (GET_CELL_INFO*) pGetCellInfo;
lParam = (LPARAM) (LPWSTR) szString;
```

## Parameters

`pGetCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Specifies a string to set.

## Return Values

The return value is 0 or positive if succeeded, or negative if failed.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Version

Supported on Version 16.7 or later.
