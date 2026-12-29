# EE\_UNPIVOT

Converts columns into rows by flattening the CSV data. You can send this message explicitly or use the [Editor\_Unpivot](../macro/editor_unpivot) inline function.

```cpp
EE_UNPIVOT
wParam = (WPARAM)(UNPIVOT_INFO*)pInfo;
lParam = 0;
```

## Parameters

`pInfo`

Specifies the pointer to the [UNPIVOT\_INFO](../structure/unpivot_info) structure.

## Return Values

The return value is a negative value if it fails.

In Version 26.5.3 and earlier, the return value is S\_OK if the parameters are valid, even if the conversion itself fails.

In Fast View mode, the return value is E\_NOTIMPL.

## Version

Supported on Version 21.4 or later.
