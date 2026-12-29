# EE\_SPLIT\_COLUMN

Splits specified columns of the current CSV document. You can send this message explicitly or use the [Editor\_SplitColumn](../macro/editor_splitcolumn) inline function.

```cpp
EE_SPLIT_COLUMN
wParam = (WPARAM)(SPLIT_COLUMN_INFO*)pInfo;
lParam = 0;
```

## Parameters

`pInfo`

Specifies the pointer to the [SPLIT\_COLUMN\_INFO](../structure/split_column_info) structure.

## Return Values

The return value is a negative value if it fails.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Version

Supported on Version 19.9 or later.
