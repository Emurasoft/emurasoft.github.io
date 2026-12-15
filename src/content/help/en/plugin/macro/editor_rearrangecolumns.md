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

The return value is an HRESULT. If the message succeeds, the return value is S\_OK (zero). If the message fails,
the return value is an error value. In Fast View, the return value is E\_NOTIMPL unless editing is enabled.

## Version

Supported on Version 22.1 or later.
