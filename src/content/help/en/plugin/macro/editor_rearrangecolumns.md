# Editor\_RearrangeColumns

Rearranges CSV columns. You can use this inline function or explicitly send the [EE\_REARRANGE\_COLUMNS](../message/ee_rearrange_columns) message.

```cpp
HRESULT Editor_RearrangeColumns( HWND hwnd, UINT nColumnArraySize, const int* piColumn );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`nColumnArraySize`

Specifies the number of columns specified in the `piColumn` parameter.

`piColumn`

Specifies an array of integers, indicating the order of columns to be rearranged. For instance, "0, 2, 4" indicates the result will include the first, third, and fifth columns of the original CSV document.

## Return Values

Returns the HRESULT value. A zero or positive value means success while a negative value means failure.

## Version

Supported on Version 22.1 or later.
