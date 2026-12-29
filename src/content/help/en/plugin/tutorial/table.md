# Sorting and Filtering a Table (Tutorial)

[Working with CSV (Tutorial)](csv) shows how to read and write cells. This page uses the commands of EmEditor for whole columns. They are much faster than a loop over all cells. {{win}}

The examples need a document in a CSV mode with headings such as `Name`, `Price`, and `Quantity` in the first line.

## Sort by the Name of a Column

The functions need the number of a column, but the user knows its name. `FindColumn` looks for the name in the headings.

```cpp
// Returns the number of the column with this heading (the first column is 0), or -1.
static int FindColumn( HWND hwndView, LPCWSTR pszName )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const int nColumns = (int)Editor_GetCell( hwndView, &gci, NULL );   // 0 if the document is not in CSV mode
	for( int i = 0; i < nColumns; i++ ){
		WCHAR sz[260] = { 0 };
		gci.iColumn = i;
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		if( _wcsicmp( sz, pszName ) == 0 )  return i;
	}
	return -1;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );   // the first line does not move

	COLUMN_INFO ci = { 0 };
	ci.iCol = iColumn;
	ci.nFlags = SORT_NUM;   // from the largest number to the smallest number
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

- `EI_SET_HEADING_LINES` tells EmEditor that the first line is a heading. Sorting and filters then leave it where it is.
- To sort by two columns, use an array of two `COLUMN_INFO` structures. The first one is the most important.

## Copy Only Some of the Lines

This example shows only the lines with a price from 20 to 100, and copies them into a new document. It uses `FindColumn` of the first example, and `GetLine` of [Working with Lines (Tutorial)](lines).

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );
	Editor_Filter( hwndView, L"[20,100]", iColumn, FLAG_FIND_NUMBER_RANGE, 0, 0 );

	// Copies the lines that are displayed into a new document.
	std::wstring str;
	const UINT_PTR nCount = Editor_GetLines( hwndView, POS_VIEW );
	for( UINT_PTR y = 0; y < nCount; y++ ){
		POINT_PTR ptView = { 0, (LONG_PTR)y }, pt;
		Editor_ViewToLogical( hwndView, &ptView, &pt );
		str += GetLine( hwndView, pt.y ) + L"\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );
}
```

- `FLAG_FIND_NUMBER_RANGE` searches a [range of numbers](../../howto/search/search_number).
- While a filter is on, the display coordinates count only the lines that are displayed. `Editor_ViewToLogical` returns the real line.
- `Editor_Filter( hwndView, L"", -1, 0, 0, 0 )` turns the filter off.

## Add a Column with Results

This example multiplies two columns and writes the results into a new column at the end of the table. It also uses `FindColumn`.

```cpp
static std::wstring GetCellText( HWND hwndView, UINT_PTR y, int iColumn )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = y;
	gci.iColumn = iColumn;
	WCHAR sz[260] = { 0 };
	gci.cch = _countof( sz );
	Editor_GetCell( hwndView, &gci, sz );
	return sz;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const int iPrice = FindColumn( hwndView, L"Price" ), iQuantity = FindColumn( hwndView, L"Quantity" );
	if( iPrice < 0 || iQuantity < 0 )  return;

	std::wstring str = L"Total";   // the heading, and then one value for each line
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"\n%g", _wtof( GetCellText( hwndView, y, iPrice ).c_str() ) * _wtof( GetCellText( hwndView, y, iQuantity ).c_str() ) );
		str += sz;
	}
	GET_CELL_INFO gci = { 0 };
	gci.iColumn = -1;
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = (int)Editor_GetCell( hwndView, &gci, NULL );   // behind the last column
	cs.yLines = nLines;
	cs.pBuf = str.data();
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // the last line may be empty
	Editor_SetColumn( hwndView, &cs );
}
```

`Editor_SetColumn` writes all cells in one step, and one Undo removes the column.

## Other Commands for Tables

| Task | Function |
| --- | --- |
| Delete lines that have the same value in a column | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| Add up or count values by group | [`Editor_PivotTable`](../macro/editor_pivottable) |
| Combine two documents by a common column | [`Editor_Join`](../macro/editor_join) |
| Split one column into several columns | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| Delete or move columns | [`Editor_EditColumn`](../macro/editor_editcolumn) |

## See Also

- [Working with CSV (Tutorial)](csv)
- [Large Files (Tutorial)](large_files)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_Filter](../macro/editor_filter)
- [Editor\_SetColumn](../macro/editor_setcolumn)
