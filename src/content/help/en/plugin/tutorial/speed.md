# Making a Plug-in Faster (Tutorial)

A plug-in that works well with a small file can be slow with 100,000 lines. Usually only a few lines of code are the reason. This page shows which ways are fast. The examples use the file `EditorHelpers.h` of [Useful Helper Functions (Tutorial)](helpers). {{win}}

## Change the Text Once

The following example inserts `> ` at the beginning of each line. It is easy to read, but slow, because EmEditor moves the cursor, draws the text, and records a step for **Undo** for each line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"> " );
	}
}
```

The following example has the same result. It reads the whole text, makes the new text in memory, and inserts it once.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	std::wstring strNew;
	strNew.reserve( str.length() + str.length() / 4 );
	size_t nStart = 0;
	for( ;; ){
		const size_t nEnd = str.find( L'\n', nStart );
		strNew += L"> ";
		strNew.append( str, nStart, nEnd == std::wstring::npos ? nEnd : nEnd + 1 - nStart );
		if( nEnd == std::wstring::npos )  break;
		nStart = nEnd + 1;
	}
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	InsertText( hwndView, strNew );   // one change, and one step for Undo
}
```

If EmEditor can do the change itself, one call is enough:

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
}
```

These are the times of a test on a fast computer. On other computers the numbers are different, but the relation is similar.

| Way | 10,000 lines | 100,000 lines |
| --- | --- | --- |
| One change for each line | 8.5 s | not measured |
| One change for each line, with `Editor_Redraw` | 1.2 s | 9.5 s |
| Read the whole text, and insert it once | 0.005 s | 0.03 s |
| `Editor_FindReplace` | 0.005 s | 0.03 s |

- If the plug-in must change many places separately, use the class `CManyChanges` of `EditorHelpers.h`. It turns off drawing with [`Editor_Redraw`](../macro/editor_redraw), and makes one step for **Undo**.
- If only a part of the text changes, select and replace only this part. When you replace the whole text, bookmarks can be lost.
- For the search functions, see [Finding and Replacing (Tutorial)](search).

## Read the Text Once

[`Editor_GetLineW`](../macro/editor_getlinew) is good if you need a few lines. If you need all lines, read the whole text with [`Editor_GetTextW`](../macro/editor_gettextw), and go through it in memory. With 1,000,000 lines, this needed 0.12 seconds instead of 1.2 seconds.

The following example finds the longest line.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetText( hwndView );
	size_t nLine = 1, nLongest = 1, cchLongest = 0;
	for( LPCWSTR p = str.c_str(); ; nLine++ ){
		const size_t cch = wcscspn( p, L"\r\n" );   // the length of the line
		if( cch > cchLongest ){
			cchLongest = cch;
			nLongest = nLine;
		}
		p += cch;
		if( *p == 0 )  break;
		p += ( p[0] == L'\r' && p[1] == L'\n' ) ? 2 : 1;   // CR+LF is one newline
	}
	SetStatus( hwndView, L"Line %Iu is the longest line (%Iu characters).", nLongest, cchLongest );
}
```

The whole text needs 2 bytes of memory for each character. For very large files, read parts of the text. See [Large Files (Tutorial)](large_files).

## Do Not Work for Each Event

`OnEvents` runs for each key and for each movement of the cursor. If it takes long, typing becomes slow.

- First check `nEvent`, and leave the function at once if the event is not one that you need.
- If something must be calculated from the text, only remember in the event that the text changed, and calculate when `EVENT_IDLE` comes, or a moment after the last change. See [Reliable Plug-ins (Tutorial)](reliable) and [Timers and Delayed Work (Tutorial)](timer).
- `QueryStatus` also runs often. Return a value that you already know. Do not read files there.

## Long Work

If the work takes more than a second even so, move the calculation to a thread, so that the user can continue to work. The thread must not use the document. See [Long Work in the Background (Tutorial)](thread).

## Measure

Measure before and after you change the code. Use the release version of the plug-in, because the debug version is much slower.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	LARGE_INTEGER nFrequency, nStart, nEnd;
	QueryPerformanceFrequency( &nFrequency );
	QueryPerformanceCounter( &nStart );

	const std::wstring str = GetText( hwndView );   // the code to measure

	QueryPerformanceCounter( &nEnd );
	SetStatus( hwndView, L"%.1f ms", ( nEnd.QuadPart - nStart.QuadPart ) * 1000.0 / nFrequency.QuadPart );
}
```

The profiler of Visual Studio shows which function needs the time. Start it from the **Debug** menu with **Performance Profiler**.

## See Also

- [Large Files (Tutorial)](large_files)
- [Long Work in the Background (Tutorial)](thread)
- [Undo and Many Changes (Tutorial)](undo)
- [Reliable Plug-ins (Tutorial)](reliable)
