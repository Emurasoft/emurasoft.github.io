# Editor\_SetColumn

Sets a column of text. You can use this inline function or explicitly send the
[EE\_SET\_COLUMN](../message/ee_set_column) message.

```cpp
HRESULT Editor_SetColumn( HWND hwnd, COLUMN_STRUCT* pColumnStruct );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pColumnStruct`

Pointer to the [COLUMN\_STRUCT](../structure/column_struct) structure.

## Return Values

The return value is 0 or positive if succeeded, or negative if failed.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Examples

The following example inserts a column of line numbers before the first column of a CSV document.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::wstring str;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( y > 0 )  str += L"\n";
		str += ( y == 0 ) ? std::wstring( L"No" ) : std::to_wstring( y );
	}
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = 0;
	cs.yLineTop = 0;
	cs.yLines = nLines;
	cs.pBuf = &str[0];
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // the last line may be empty
	Editor_SetColumn( hwndView, &cs );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 16.7 or later.
