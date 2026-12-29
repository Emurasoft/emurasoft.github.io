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

Zero-based index of the selection of which the information will be set. The selections are ordered from the top of the document.

`pSelInfo`

Pointer to the
[SEL\_INFO](../../plugin/structure/sel_info) structure.

## Return Values

TRUE if the specified selection information is set. The
return value is FALSE if the selection is not multiple selection mode or an
error occurs in the function. The return value is also FALSE in Fast View mode. If the new selection overlaps another selection, they are combined, and the number of selections becomes smaller. If you move a selection past another one, the indexes change.

## Version

Supported on Version 20.2 or later.
