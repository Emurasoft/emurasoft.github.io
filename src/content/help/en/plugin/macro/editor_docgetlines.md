# Editor\_DocGetLines

Retrieves the number of the lines for the specified document. You can use this inline function or explicitly send the [EE\_GET\_LINES](../message/ee_get_lines) message.

```cpp
UINT_PTR Editor_DocGetLines( HWND hwnd, int iDoc, int nLogical );
UINT_PTR Editor_DocGetLines( HWND hwnd, HEEDOC hDoc, int nLogical );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`iDoc`

Specifies the zero-based index of the tab of the target document. If the tab has two documents in a split window, the active one is targeted. If -1 is specified, the currently active document will be targeted.

`hDoc`

Specifies the handle to the target document. If NULL is specified, the currently active document will be targeted.

`nLogical`

Specifies one of the following values.

| Value | Meaning |
| --- | --- |
| POS\_VIEW | Display Coordinates |
| POS\_LOGICAL\_A | Logical Coordinates (Count double-byte characters as two) |
| POS\_LOGICAL\_W | Logical Coordinates (Count double-byte characters as one) |

## Return Values

Returns the number of the lines in the document. If the last line is ended with
a return, the last line will be counted. If the text is empty, returns one.

## Examples

The following example displays the number of lines of all open documents.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	UINT_PTR nTotal = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		nTotal += Editor_DocGetLines( hwndView, hDoc, POS_LOGICAL_W );
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d documents have %Iu lines.", nDocs, nTotal );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).
