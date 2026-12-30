# EE\_REARRANGE\_COLUMNS

Rearranges CSV columns. You can send this message explicitly or use the [Editor\_RearrangeColumns](../macro/editor_rearrangecolumns) inline function.

```cpp
EE_REARRANGE_COLUMNS
wParam = (WPARAM) (REARRANGE_COLUMNS_INFO*)pInfo;
lParam = 0;
```

## Parameters

`pInfo`

Specifies the pointer to the [REARRANGE\_COLUMNS\_INFO](../structure/rearrange_columns_info) structure. The `cbSize` member must be sizeof(REARRANGE\_COLUMNS\_INFO).

## Return Values

The return value is an HRESULT. If the message succeeds, the return value is S\_OK (zero). If the message fails,
the return value is an error value. In Fast View, the return value is E\_NOTIMPL unless editing is enabled. If a line does not have one of the specified columns, the message fails. In Version 26.5.3 and earlier, the lines before that line are already rearranged when the message fails, and the message also changes the hidden lines if a filter is used.

## Version

Supported on Version 22.1 or later.
