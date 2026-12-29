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

Zero-based index of the selection of which the information will be set. The selections are ordered from the top of the document.

`pSelInfo`

Pointer to the
[SEL\_INFO](../structure/sel_info) structure.

## Return Values

TRUE if the specified selection information is set. The
return value is FALSE if the selection is not multiple selection mode or an
error occurs in the function. The return value is also FALSE in Fast View mode. If the new selection overlaps another selection, they are combined, and the number of selections becomes smaller. If you move a selection past another one, the indexes change.

## Examples

The following example makes each of the multiple selections one character shorter.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	for( UINT_PTR i = 0; i < nCount; i++ ){
		SEL_INFO si = { 0 };
		si.cbSize = sizeof( si );
		if( Editor_GetMultiSel( hwndView, i, &si ) && si.ptEnd.x > si.ptStart.x ){
			si.ptEnd.x--;
			si.ptCaret = si.ptEnd;
			Editor_SetMultiSel( hwndView, i, &si );
		}
	}
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 20.2 or later.
