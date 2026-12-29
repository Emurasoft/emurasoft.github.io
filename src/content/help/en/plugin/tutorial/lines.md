# Working with Lines (Tutorial)

A document consists of lines, and the first line has the number 0. {{win}}

## Read All Lines

This example counts the empty lines. The function `GetLine` is useful in many plug-ins.

```cpp
static std::wstring GetLine( HWND hwndView, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // the size, including the null character
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	return std::wstring( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT_PTR nEmpty = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( GetLine( hwndView, y ).empty() )  nEmpty++;
	}
	WCHAR sz[100];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`FLAG_LOGICAL` means that a long line counts as one line, even if it is wrapped in the window. See [Positions in the Text (Tutorial)](positions).

## Change All Lines

This example inserts "> " at the beginning of each line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );   // no drawing during the changes
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );   // one Undo for all changes
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		Editor_InsertW( hwndView, L"> ", true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
	Editor_Redraw( hwndView, TRUE );
}
```

- The loop runs from the last line to the first line. A change of the text does not move the lines that are still to be done, even if you insert or delete lines.
- [`Editor_Redraw`](../macro/editor_redraw) stops the drawing of the window. This makes the plug-in much faster.
- `EI_COMBINE_HISTORY` combines the changes, so the user needs only one **Undo**. Always set it to FALSE at the end.

If a document has many lines, one insertion for each line is slow. Then create the new text in a string and insert it once, or use a regular expression. This line does the same as the example above, but it does not change the empty line after the last newline:

```cpp
Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
```

## See Also

- [Editor\_GetLineW](../macro/editor_getlinew)
- [Editor\_GetLines](../macro/editor_getlines)
- [Editor\_Info](../macro/editor_info)
- [Large Files (Tutorial)](large_files)
- [Useful Helper Functions (Tutorial)](helpers)
