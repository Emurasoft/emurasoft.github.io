# EE\_CONVERT\_EX

Converts characters. You can send this message explicitly or use the
[Editor\_Convert](../macro/editor_convert) inline function.

```cpp
EE_CONVERT_EX
wParam = (WPARAM) (CONVERT_INFO*)pInfo;
lParam = 0;
```

## Parameters

`pInfo`

Specifies the pointer to the [CONVERT\_INFO](../structure/convert_info) structure.

## Return Values

If the message succeeds, the return value is S\_OK, or S\_FALSE if nothing was changed. Otherwise, the return value is an error HRESULT value. If `pInfo` is NULL or its `cbSize` member is not valid, the return value is E\_INVALIDARG.

## Version

Supported on Version 22.1 or later.
