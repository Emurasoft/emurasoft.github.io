# Editor\_GetMultiSel

Retrieves the information of a specified selection when multiple selections
are available. You can use this inline function or explicitly send the [EE\_GET\_MULTI\_SEL](../message/ee_get_multi_sel) message.

```cpp
UINT_PTR Editor_GetMultiSel( HWND hwnd, UINT_PTR iSel, SEL_INFO* pSelInfo );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iSel`

Zero-based index of the selection of which the information will be retrieved. The selections are ordered from the top of the document. If -1 is specified, the number of selections will be returned. The number is 0 if there are no multiple selections, even if text is selected. In this case, use [Editor\_GetSelStart](editor_getselstart) and [Editor\_GetSelEnd](editor_getselend).

`pSelInfo`

Pointer to the
[SEL\_INFO](../structure/sel_info) structure.

## Return Values

If `iSel` is -1, the return value is the number of selections.
Otherwise, TRUE if the specified selection information is retrieved. The
return value is FALSE if the selection is not multiple selection mode or an
error occurs in the function.

## Examples

The following example displays the number of selections, and the line where the first one begins.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
	if( nCount == 0 )  return;   // no multiple selections
	SEL_INFO si = { 0 };
	si.cbSize = sizeof( si );
	Editor_GetMultiSel( hwndView, 0, &si );
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu selections. The first one begins on line %Id.", nCount, si.ptStart.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 13.00 or later.
