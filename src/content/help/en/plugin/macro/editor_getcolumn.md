# Editor\_GetColumn

Gets a column of text in CSV mode. You can use this inline function or explicitly send the
[EE\_GET\_COLUMN](../message/ee_get_column) message.

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pColumnStruct`

Pointer to the [COLUMN\_STRUCT](../structure/column_struct) structure.

## Return Values

The return value is the size of the buffer including the terminating NULL in characters needed to retrieve the text if succeeded, or negative if failed. The return value can be larger than the exact size to retrieve the text.
