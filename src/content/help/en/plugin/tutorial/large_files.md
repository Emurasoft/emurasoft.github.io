# Large Files (Tutorial)

Many people use EmEditor because it opens very large files. A plug-in that works with a small file can be slow, or can need too much memory, if the file has many gigabytes. {{win}}

## Which Way Is Fast

These times are from a test with 524,288 lines. Each way counts the lines that begin with `ERROR`.

| Way | Time |
| --- | --- |
| One search with `Editor_FindReplace` | 0.01 seconds |
| A copy of the whole text with `Editor_GetTextW` | 0.01 seconds |
| `Editor_GetLineW` for each line | 0.2 seconds |

- **A search** needs no memory for the text, so it is the best way for large files.
- **A copy of the whole text** needs two bytes for each character. For a file of 1 GB in English, that is about 2 GB of memory. `Editor_GetTextW` cannot return a text with more than about 2,147,483,647 characters.
- **Line by line** needs only little memory, and your code can do everything with the text.

## Let EmEditor Count

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	UINT64 nTotal = 0;
	Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"^ERROR", NULL, &nTotal, NULL );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // the search also selected a match
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

Functions such as [`Editor_Sort`](../macro/editor_sort), [`Editor_ManageDuplicates`](../macro/editor_manageduplicates), [`Editor_Filter`](../macro/editor_filter), and [`Editor_Convert`](../macro/editor_convert) also work with large files.

## Read Line by Line

The following example uses one buffer for all lines, shows the progress on the status bar, and stops if the user presses ESC.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT64 nTotal = 0;
	std::vector<WCHAR> buf( 4096 );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		const UINT_PTR nSize = Editor_GetLineW( hwndView, &gli, NULL );
		if( nSize > buf.size() )  buf.resize( nSize );   // the buffer is used again for the next line
		gli.cch = buf.size();
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( wcsncmp( buf.data(), L"ERROR", 5 ) == 0 )  nTotal++;

		if( y % 100000 == 0 ){
			WCHAR sz[80];
			swprintf_s( sz, L"%d%%  (Press ESC to cancel)", (int)( y * 100 / nLines ) );
			Editor_SetStatusW( hwndView, sz );
			if( GetAsyncKeyState( VK_ESCAPE ) < 0 )  return;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

## Use Large Numbers

A file can have more than 4 billion lines. Use `UINT_PTR` or `LONG_PTR` for lines and positions, and `UINT64` for counts. An `int` or a `UINT` is too small. If the compiler displays the warning C4244 or C4267, look for such a place.

## Fast View and Disk-Based Mode

EmEditor opens very large files in a way that needs less memory. The following example displays which way the document uses.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bFastView = Editor_Info( hwndView, EI_GET_FAST_VIEW, 0 ) > 0;
	const bool bLarge = Editor_Info( hwndView, EI_IS_LARGE_DOC, 0 ) != 0;
	const bool bReadOnly = Editor_Info( hwndView, EI_GET_READ_ONLY, 0 ) != 0;
	WCHAR sz[100];
	swprintf_s( sz, L"Fast View: %d, very large: %d, read-only: %d", bFastView, bLarge, bReadOnly );
	Editor_SetStatusW( hwndView, sz );
}
```

In Fast View, a plug-in reads and changes the text, moves the cursor, and searches with the same functions. Some functions are not available there, so check the return values.

If the document is read-only, changes have no effect. Check `EI_GET_READ_ONLY` before a long operation.

## See Also

- [Working with Lines (Tutorial)](lines)
- [Finding and Replacing (Tutorial)](search)
- [Long Work in the Background (Tutorial)](thread)
- [Editor\_Info](../macro/editor_info)
- [Making a Plug-in Faster (Tutorial)](speed)
