# Editor\_SetCell

Sets the text on the specified cell. You can use this inline function or explicitly send the
[EE\_SET\_CELL](../message/ee_set_cell) message.

```cpp
HRESULT Editor_SetCell( HWND hwnd, GET_CELL_INFO* pCellInfo, LPCWSTR szString );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Specifies a string to set.

## Return Values

The return value is 0 or positive if succeeded, or negative if failed.

In Fast View mode, the return value is E\_NOTIMPL unless editing is enabled.

## Examples

The following example writes the current date into the first cell of the second line. EmEditor adds quotation marks if they are necessary.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, 0, NULL, L"yyyy-MM-dd", szDate, _countof( szDate ), NULL );
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_AUTO_QUOTE;
	gci.yLine = 1;
	gci.iColumn = 0;
	Editor_SetCell( hwndView, &gci, szDate );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 16.7 or later.
