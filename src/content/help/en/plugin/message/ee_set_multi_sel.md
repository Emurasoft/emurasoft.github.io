# EE\_SET\_MULTI\_SEL

Sets the information of a specified selection when multiple selections
are available. You can send this message
explicitly or use the [Editor\_SetMultiSel](../macro/editor_setmultisel) inline function.

```cpp
EE_SET_MULTI_SEL
wParam = (WPARAM) (UINT_PTR) iSel;
lParam = (LPARAM) (const SEL_INFO*) pSelInfo;
```

## Parameters

`iSel`

Index of the selection of which the information will be set.

`pSelInfo`

Pointer to the
[SEL\_INFO](../../plugin/structure/sel_info) structure.

## Return Values

TRUE if the specified selection information is set. The
return value is FALSE if the selection is not multiple selection mode or an
error occurs in the function. The return value is also FALSE in Fast View mode.

## Version

Supported on Version 20.2 or later.
