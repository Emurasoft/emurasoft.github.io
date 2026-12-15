# Editor\_SetMultiSel

Sets the information of a specified selection when multiple selections
are available. You can use this inline function or explicitly send the [EE\_SET\_MULTI\_SEL](../message/ee_set_multi_sel) message.

```cpp
UINT_PTR Editor_SetMultiSel( HWND hwnd, UINT_PTR iSel, const SEL_INFO* pSelInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iSel`

Index of the selection of which the information will be set.

`pSelInfo`

Pointer to the
[SEL\_INFO](../structure/sel_info) structure.

## Return Values

TRUE if the specified selection information is set. The
return value is FALSE if the selection is not multiple selection mode or an
error occurs in the function.
