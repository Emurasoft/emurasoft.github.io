# Editor\_GetCell

Retrieves the Unicode text on the specified cell. You can use this inline function or explicitly send the
[EE\_GET\_CELL](../message/ee_get_cell) message.

```cpp
UINT_PTR Editor_GetCell( HWND hwnd, GET_CELL_INFO* pGetCellInfo, LPWSTR szString );
```

## Parameters

`hwnd`

Specifies the window handle of the view or frame of EmEditor.

`pGetCellInfo`

Pointer to the [GET\_CELL\_INFO](../structure/get_cell_info) structure.

`szString`

Pointer to the buffer that will receive the text.

## Return Values

The return value is the required
size, in characters, for a buffer that can receive the text, whether _pGetCellInfo->cch_ is zero or not. If _pGetCellInfo->iColumn_ is -1, the return value is the number of columns, or 0 if the document is not in CSV mode. If the line or the column does not exist, the return value is 0. In Fast View mode, only the columns that have been displayed so far are counted, and other columns cannot be retrieved. If the buffer is too small, the text is truncated. In Version 26.5.3 and earlier, the text is empty in this case if CELL\_INCLUDE\_QUOTES or CELL\_INCLUDE\_QUOTES\_AND\_DELIMITER is specified.

## Examples

The following example displays the text of the cell on the second line and in the third column of a CSV document. Line and column numbers begin at 0.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = 1;
	gci.iColumn = 2;
	gci.cch = Editor_GetCell( hwndView, &gci, NULL );   // the size of the buffer
	if( gci.cch == 0 )  return;   // the cell does not exist
	std::vector<WCHAR> buf( gci.cch );
	Editor_GetCell( hwndView, &gci, buf.data() );
	MessageBoxW( hwndView, buf.data(), L"My Plug-in", MB_OK );
}
```

The code replaces the functions with the same names in `MyPlugin.cpp` of [Your First Plug-in (Tutorial)](../tutorial/first_plugin).

## Version

Supported on Version 14.7 or later.
