# Useful Helper Functions (Tutorial)

Many functions of EmEditor need a structure, or two calls with a buffer. This header file makes the most frequent tasks short. You can copy it to your project. {{win}}

## Header File

Save this code as `EditorHelpers.h` in the folder of your project. In `MyPlugin.cpp`, add `#include "EditorHelpers.h"` below `#include "MyPlugin.h"`.

```cpp
#pragma once
#include <string>
#include <vector>
#include <stdarg.h>

// the whole text of the document
inline std::wstring GetText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// the selected text, or an empty string
inline std::wstring GetSelText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetSelTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetSelTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// one line without its newline; the first line is 0
inline std::wstring GetLine( HWND hwnd, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwnd, &gli, NULL );
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwnd, &gli, buf.data() );
	return buf.data();
}

// the number of lines
inline UINT_PTR GetLineCount( HWND hwnd )
{
	return Editor_GetLines( hwnd, POS_LOGICAL_W );
}

// inserts text, or replaces the selected text; never overwrites the text behind it
inline void InsertText( HWND hwnd, const std::wstring& str )
{
	Editor_InsertW( hwnd, str.c_str(), true );
}

inline void SelectAll( HWND hwnd )
{
	Editor_ExecCommand( hwnd, EEID_EDIT_SELECT_ALL );
}

// the position of the cursor; the first line and the first column are 0
inline POINT_PTR GetCursor( HWND hwnd )
{
	POINT_PTR pt = { 0 };
	Editor_GetCaretPos( hwnd, POS_LOGICAL_W, &pt );
	return pt;
}

// moves the cursor, or selects the text up to the new position
inline void MoveCursor( HWND hwnd, LONG_PTR x, LONG_PTR y, bool bSelect = false )
{
	POINT_PTR pt = { x, y };
	Editor_SetCaretPosEx( hwnd, POS_LOGICAL_W, &pt, bSelect );
}

// the full path of the file; a new document has only a name, for example Untitled-1
inline std::wstring GetFilePath( HWND hwnd )
{
	std::vector<WCHAR> buf( 32768 );   // the longest path of Windows
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwnd, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	return buf.data();
}

// the name of the document without the folder
inline std::wstring GetFileName( HWND hwnd )
{
	const std::wstring str = GetFilePath( hwnd );
	return str.substr( str.find_last_of( L'\\' ) + 1 );
}

// shows a text on the status bar, with the format of printf
inline void SetStatus( HWND hwnd, LPCWSTR pszFormat, ... )
{
	WCHAR sz[500];
	va_list args;
	va_start( args, pszFormat );
	_vsnwprintf_s( sz, _countof( sz ), _TRUNCATE, pszFormat, args );
	va_end( args );
	Editor_SetStatusW( hwnd, sz );
}

// makes one Undo of all changes while the object exists, and stops the drawing
class CManyChanges
{
	HWND m_hwnd;
public:
	explicit CManyChanges( HWND hwnd ) : m_hwnd( hwnd )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CManyChanges()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, TRUE );
	}
};
```

## Examples

This example changes the selected text, or the whole document if nothing is selected, to uppercase.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetSelText( hwndView );
	if( str.empty() ){
		str = GetText( hwndView );
		SelectAll( hwndView );
	}
	if( !str.empty() )  CharUpperBuffW( str.data(), (DWORD)str.length() );
	InsertText( hwndView, str );

	const POINT_PTR pt = GetCursor( hwndView );
	SetStatus( hwndView, L"%s, line %Id", GetFileName( hwndView ).c_str(), pt.y + 1 );
}
```

This example inserts "- " at the beginning of each line that is not empty. One **Undo** removes all changes, because the object `changes` exists until the end of the function.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	CManyChanges changes( hwndView );
	for( UINT_PTR y = GetLineCount( hwndView ); y-- > 0; ){
		if( GetLine( hwndView, y ).empty() )  continue;
		MoveCursor( hwndView, 0, y );
		InsertText( hwndView, L"- " );
	}
}
```

## Notes

- `hwnd` can be the window of the view or of the frame. If it is the frame, the functions use the active document.
- The functions copy the text. If a document is very large, do not call `GetText`: read one line after the other. See [Large Files (Tutorial)](large_files).
- `GetText` and `GetSelText` return the newlines as they are in the document.
- `GetText` also returns the heading lines of a CSV document and the lines that a filter hides, but `SelectAll` does not select them. Do not replace the whole text in this way if the document has such lines.

## See Also

- [Reading and Changing Text (Tutorial)](text)
- [Working with Lines (Tutorial)](lines)
- [From a Macro to a Plug-in (Tutorial)](from_macro)
- [Useful Short Plug-ins (Tutorial)](recipes)
