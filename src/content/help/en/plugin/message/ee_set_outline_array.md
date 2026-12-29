# EE\_SET\_OUTLINE\_ARRAY

Sets the outline levels for the specified multiple lines. You can send this message
explicitly or use the
[Editor\_SetOutlineArray](../macro/editor_setoutlinearray) inline function.

```cpp
EE_SET_OUTLINE_ARRAY
wParam = (WPARAM) 0;
lParam = (LPARAM) (OUTLINE_ARRAY_INFO*) pOutlineArrayInfo;
```

## Parameters

`pOutlineArrayInfo`

Pointer to an [OUTLINE\_ARRAY\_INFO](../structure/outline_array_info) structure.

## Return Values

The return value is FALSE if there was no change. Otherwise, the return
value is TRUE. Documents opened in disk-based mode (EI\_IS\_LARGE\_DOC returns TRUE) or in Fast View mode are not changed.

If the Outline bar or the outline guide of EmEditor is open, EmEditor calculates the levels itself and replaces the levels that you set.

## Version

Supported in EmEditor Professional Version 13 or later.
