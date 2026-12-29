# Reliable Plug-ins (Tutorial)

A plug-in runs inside EmEditor. An error in the plug-in can close EmEditor, and the user can lose text. This page shows how to avoid the most frequent mistakes. To find the place of an error, see [If a Plug-in Causes an Error (Tutorial)](crash). {{win}}

## Catch Exceptions

Functions of the C++ library throw exceptions, for example if there is not enough memory. No exception may leave the functions of your class.

The following example adds the numbers of all lines. `std::stoull` throws an exception if a line is not a number.

```cpp
#include <stdexcept>

static UINT64 SumNumbers( HWND hwndView )
{
	UINT64 nSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		if( !str.empty() )  nSum += std::stoull( str );   // throws an exception if the line is not a number
	}
	return nSum;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	try {
		Editor_SetStatusW( hwndView, std::to_wstring( SumNumbers( hwndView ) ).c_str() );
	}
	catch( const std::bad_alloc& ){
		MessageBoxW( m_hWnd, L"There is not enough memory.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
	catch( const std::exception& ){
		MessageBoxW( m_hWnd, L"A line is not a number.", L"My Plug-in", MB_OK | MB_ICONSTOP );
	}
}
```

The function `GetLine` is in [Working with Lines (Tutorial)](lines).

## Change the Text in an Event

A plug-in can change the text when `EVENT_CHANGE` comes. While your plug-in handles an event, EmEditor usually does not send new events for its own changes, so there is no endless loop. If the plug-in needs to know about these changes, for example for a list in a bar, update the list in the same function.

The following example replaces each full-width space with two spaces.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_CHANGE ) )  return;

	Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"\u3000", L"  ", NULL, NULL );
}
```

If the user selects **Undo**, `EVENT_CHANGE` comes again, and the example replaces the text again. The user cannot undo such a change. Do this only if the text must never contain the old characters.

## Do the Work When EmEditor Is Idle

Some events come for each key. Only remember that something was changed, and do the work when `EVENT_IDLE` comes.

```cpp
void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( nEvent & ( EVENT_CHANGE | EVENT_DOC_SEL_CHANGED ) ){
		m_bUpdate = true;    // remember only
	}
	if( ( nEvent & EVENT_IDLE ) && m_bUpdate ){
		m_bUpdate = false;
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu lines", Editor_GetLines( hwndView, POS_LOGICAL_W ) );
		Editor_SetStatusW( hwndView, sz );
	}
}

void CMyFrame::OnCommand( HWND hwndView )
{
}
```

Add this line to the class:

```cpp
bool m_bUpdate = true;
```

## Check List

- Check the return value of `Editor_GetLineW`, `Editor_GetTextW`, and other functions with a buffer, and get the size of the buffer first.
- A path can be longer than `MAX_PATH`. `EI_GET_FILE_NAME_EX` returns a path of any length. See [STRING\_BUF](../structure/string_buf).
- Set all fields of a structure to 0, and set `cbSize`: `COMPARE_INFO ci = { 0 }; ci.cbSize = sizeof( ci );`
- Do not keep the index of a document. It changes when the user moves or closes a tab. Keep the handle (`HEEDOC`).
- Do not keep `hwndView` in a global variable. There can be several windows. See [Plug-ins and Several Windows (Tutorial)](windows).
- When `EVENT_CLOSE_FRAME` comes, destroy the windows, stop the timers, and wait until the threads end.
- Test the plug-in with an empty document, with a read-only file, with several selections, in CSV mode, and in Fast View.

## See Also

- [Building and Debugging (Tutorial)](build_debug)
- [If a Plug-in Does Not Work (Tutorial)](troubleshoot)
- [Long Work in the Background (Tutorial)](thread)
- [Large Files (Tutorial)](large_files)
- [If a Plug-in Causes an Error (Tutorial)](crash)
- [Making a Plug-in Faster (Tutorial)](speed)
