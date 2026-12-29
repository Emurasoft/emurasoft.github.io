# Editor\_DocGetModified

Retrieves the modified state of the text of the specified document. You can use this inline function or explicitly send the [EE\_GET\_MODIFIED](../message/ee_get_modified) message.

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

The overload with `hDoc` is available only in C++.

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`hDoc`

Specifies the handle to the target document. If NULL is specified, the currently active document will be targeted.

## Return Values

If the text is modified, the return value is TRUE. If the text is not
modified, the return value is FALSE.

## Examples

The following example displays the number of modified documents.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nModified = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		if( Editor_DocGetModified( hwndView, hDoc ) )  nModified++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d of %d documents are modified.", nModified, nDocs );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on EmEditor Professional Version 5.00 or later.
