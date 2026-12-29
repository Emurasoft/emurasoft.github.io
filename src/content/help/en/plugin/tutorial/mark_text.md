# Bookmarks and Outlines (Tutorial)

With bookmarks, a plug-in shows the user which lines are important. With an outline, the user can hide the details of a text. {{win}}

## Set Bookmarks with a Search

The following example sets a bookmark in each line that contains `TODO` or `FIXME`.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_FIND_BOOKMARK | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"TODO|FIXME", NULL, NULL, NULL );

	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines have a bookmark.", (INT_PTR)Editor_Info( hwndView, EI_GET_BOOKMARK_COUNT, 0 ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## Set Bookmarks in Lines That You Choose

The commands `EEID_BOOKMARK_SET` and `EEID_BOOKMARK_RESET` work in the line of the cursor, so move the cursor first.

The following example sets a bookmark in all lines with more than 80 characters, and removes the bookmarks from all other lines.

```cpp
static void SetBookmark( HWND hwndView, UINT_PTR y, bool bSet )
{
	POINT_PTR pt = { 0, (LONG_PTR)y };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_ExecCommand( hwndView, bSet ? EEID_BOOKMARK_SET : EEID_BOOKMARK_RESET );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptOrg;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, FALSE );
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		SetBookmark( hwndView, y, GetLine( hwndView, y ).length() > 80 );
	}
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, TRUE );
}
```

The function `GetLine` is in [Working with Lines (Tutorial)](lines).

## Read the Bookmarks

The following example writes all lines with a bookmark to the **Output** bar.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	INT_PTR y = -1;   // start before the first line
	while( ( y = Editor_Info( hwndView, EI_GET_NEXT_BOOKMARK, y ) ) >= 0 ){
		str += L"Line " + std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

To remove all bookmarks of the document, run the command `EEID_BOOKMARK_CLEAR`.

## Make an Outline

The outline level of a line is a number. Lines with a higher level are below the last line with a lower level. The user can collapse them with the button on the left.

The following example makes a section of each line that ends with a colon.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// A line that ends with a colon begins a section.
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<BYTE> aLevels( nLines );
	BYTE nLevel = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		const bool bSection = !str.empty() && str.back() == L':';
		if( bSection )  nLevel = 1;
		aLevels[y] = bSection ? 0 : nLevel;
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	Editor_SetOutlineArray( hwndView, 0, nLines, aLevels.data() );
}
```

To make the outline again after each change, do this work when [`EVENT_IDLE`](events) comes.

## See Also

- [Finding and Replacing (Tutorial)](search)
- [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
- [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel)
- [Bookmarks category](../../cmd/bookmarks/index)
