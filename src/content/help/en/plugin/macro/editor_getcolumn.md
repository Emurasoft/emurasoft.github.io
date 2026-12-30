# Editor\_GetColumn

Gets a column of text in CSV mode. You can use this inline function or explicitly send the
[EE\_GET\_COLUMN](../message/ee_get_column) message.

```cpp
HRESULT Editor_GetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pColumnStruct`

Pointer to the [COLUMN\_STRUCT](../structure/column_struct) structure.

## Return Values

The return value is the size of the buffer including the terminating NULL in characters needed to retrieve the text if succeeded, or negative if failed. The return value can be larger than the exact size to retrieve the text. In Fast View mode, only the columns that have been displayed so far can be retrieved, and the message also fails if the text is longer than 67,108,864 characters. In Version 26.5.3 and earlier, an empty string is returned for other columns instead of an error.

## Examples

The following example displays the cells of the first column of a CSV document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;   // the first column
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_INCLUDE_NONE | USE_HGLOBAL;
	if( FAILED( Editor_GetColumn( hwndView, &cs ) ) || cs.hGlobalData == NULL )  return;

	LPCWSTR pszText = (LPCWSTR)GlobalLock( cs.hGlobalData );
	if( pszText != NULL ){
		MessageBoxW( hwndView, pszText, L"My Plug-in", MB_OK );
		GlobalUnlock( cs.hGlobalData );
	}
	GlobalFree( cs.hGlobalData );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 16.8 or later.
