# Working with CSV (Tutorial)

If the document is in a CSV mode, a plug-in can read and write cells. EmEditor finds the separators and the quotation marks. {{win}}

## Read Cells

This example adds the numbers of the second column.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const UINT_PTR nColumns = Editor_GetCell( hwndView, &gci, NULL );   // 0 if the document is not in CSV mode
	if( nColumns < 2 ){
		MessageBoxW( hwndView, L"Select a CSV format first.", L"My Plug-in", MB_OK );
		return;
	}

	double dSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){   // the first line has the headings
		WCHAR sz[100] = { 0 };
		gci.yLine = y;
		gci.iColumn = 1;   // the second column
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		dSum += _wtof( sz );
	}
	WCHAR szResult[80];
	swprintf_s( szResult, L"Sum: %.15g", dSum );
	MessageBoxW( hwndView, szResult, L"My Plug-in", MB_OK );
}
```

With the column -1, [`Editor_GetCell`](../macro/editor_getcell) returns the number of columns. It returns 0 if the document is not in a CSV mode, so you can test the mode in this way.

## Write a Cell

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

## Numbers of the Columns

Not all functions count the columns in the same way:

| Functions | The first column is |
| --- | --- |
| `Editor_GetCell`, `Editor_SetCell`, `Editor_GetColumn`, `Editor_SetColumn`, `Editor_Sort`, `Editor_ManageDuplicates`, `Editor_SplitColumn`, `Editor_RearrangeColumns`, `Editor_PivotTable` | 0 |
| `Editor_EditColumn`, and the strings of `Editor_Join` and `Editor_Unpivot` | 1 |

## See Also

- [Editor\_GetCell](../macro/editor_getcell)
- [Editor\_GetColumn](../macro/editor_getcolumn)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_ConvertCsv](../macro/editor_convertcsv)
- [Sorting and Filtering a Table (Tutorial)](table)
