# Useful Short Plug-ins (Tutorial)

Each example on this page is a whole command that you can use or change. Create the project as in [Your First Plug-in (Tutorial)](first_plugin), add the file `EditorHelpers.h` of [Useful Helper Functions (Tutorial)](helpers), and replace the function `OnCommand` in `MyPlugin.cpp`. {{win}}

## Quotation Marks around a Word

This example puts the selected text in quotation marks. If nothing is selected, it uses the word at the cursor.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );   // no selection: the word at the cursor
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, L"\"" + str + L"\"" );
}
```

## Increase a Number

This example adds 1 to the first number at or after the cursor. If you assign a key to the plug-in, you can press it several times to increase the number again.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const POINT_PTR pt = GetCursor( hwndView );
	const std::wstring str = GetLine( hwndView, pt.y );
	size_t nStart = str.find_first_of( L"0123456789", pt.x );
	if( nStart == std::wstring::npos )  return;
	while( nStart > 0 && str[nStart - 1] >= L'0' && str[nStart - 1] <= L'9' )  nStart--;   // the cursor is inside the number
	size_t nEnd = str.find_first_not_of( L"0123456789", nStart );
	if( nEnd == std::wstring::npos )  nEnd = str.length();
	if( nEnd - nStart > 18 )  return;   // too large for a 64-bit number

	MoveCursor( hwndView, nStart, pt.y );
	MoveCursor( hwndView, nEnd, pt.y, true );
	InsertText( hwndView, std::to_wstring( _wtoi64( str.c_str() + nStart ) + 1 ) );
	MoveCursor( hwndView, nStart, pt.y );   // ready for the next time
}
```

A minus sign before the number is ignored, and zeros at the beginning, as in `007`, are lost.

## Change myFileName to my\_file\_name

This example changes the name at the cursor from camel case to snake case, and back.

```cpp
static std::wstring ToSnakeCase( const std::wstring& str )
{
	std::wstring strOut;
	for( size_t i = 0; i < str.length(); i++ ){
		if( IsCharUpperW( str[i] ) && i > 0 && IsCharLowerW( str[i - 1] ) )  strOut += L'_';
		strOut += str[i];
	}
	CharLowerBuffW( strOut.data(), (DWORD)strOut.length() );
	return strOut;
}

static std::wstring ToCamelCase( const std::wstring& str )
{
	std::wstring strOut;
	bool bUpper = false;
	for( WCHAR ch : str ){
		if( ch == L'_' ){
			bUpper = !strOut.empty();
			continue;
		}
		strOut += ch;
		if( bUpper )  CharUpperBuffW( &strOut.back(), 1 );
		bUpper = false;
	}
	return strOut;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, str.find( L'_' ) == std::wstring::npos ? ToSnakeCase( str ) : ToCamelCase( str ) );
}
```

## Align the Equal Signs

This example inserts spaces in the selected lines, so that the first equal sign of each line is in the same column. The class `CManyChanges` of `EditorHelpers.h` makes one step for **Undo** from all changes.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.y > ptStart.y && ptEnd.x == 0 )  ptEnd.y--;   // the selection ends before this line

	size_t nMax = 0;
	for( LONG_PTR y = ptStart.y; y <= ptEnd.y; y++ ){
		const size_t n = GetLine( hwndView, y ).find( L'=' );
		if( n != std::wstring::npos && n > nMax )  nMax = n;
	}
	CManyChanges changes( hwndView );
	for( LONG_PTR y = ptStart.y; y <= ptEnd.y; y++ ){
		const size_t n = GetLine( hwndView, y ).find( L'=' );
		if( n == std::wstring::npos || n == nMax )  continue;
		MoveCursor( hwndView, n, y );
		InsertText( hwndView, std::wstring( nMax - n, L' ' ) );
	}
}
```

The example expects spaces before the equal sign, not tabs, and characters of the same width.

## Open the Header File

This example changes between a C++ file and its header file in the same folder. In `main.cpp` it opens `main.h`, and in `main.h` it opens `main.cpp`.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strPath = GetFilePath( hwndView );
	const size_t nDot = strPath.find_last_of( L'.' );
	if( nDot == std::wstring::npos || strPath.find( L'\\', nDot ) != std::wstring::npos )  return;
	const std::wstring strBase = strPath.substr( 0, nDot );
	const bool bHeader = _wcsicmp( strPath.c_str() + nDot, L".h" ) == 0;

	for( LPCWSTR pszExt : { L".cpp", L".c", L".cc" } ){
		const std::wstring strOther = strBase + ( bHeader ? pszExt : L".h" );
		if( GetFileAttributesW( strOther.c_str() ) == INVALID_FILE_ATTRIBUTES )  continue;
		LOAD_FILE_INFO_EX lfi = { 0 };
		lfi.cbSize = sizeof( lfi );
		lfi.nCP = CODEPAGE_UTF8;
		lfi.bDetectUnicode = TRUE;
		lfi.bDetectUTF8 = TRUE;
		lfi.nFlags = LFI_ALLOW_NEW_WINDOW;
		Editor_LoadFileW( hwndView, &lfi, strOther.c_str() );
		return;
	}
	SetStatus( hwndView, L"There is no other file for %s.", GetFileName( hwndView ).c_str() );
}
```

## Make a Copy of the File

This example copies the file of the document in the same folder. The date and the time are added to the name of the copy, for example `test.txt.20261231-093000.bak`. The copy contains the saved file, not the changes that are not saved yet.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring strPath = GetFilePath( hwndView );
	if( strPath.find( L'\\' ) == std::wstring::npos ){
		SetStatus( hwndView, L"Save the document first." );
		return;
	}
	SYSTEMTIME st;
	GetLocalTime( &st );
	WCHAR sz[40];
	swprintf_s( sz, L".%04d%02d%02d-%02d%02d%02d.bak", st.wYear, st.wMonth, st.wDay, st.wHour, st.wMinute, st.wSecond );
	if( CopyFileW( strPath.c_str(), ( strPath + sz ).c_str(), TRUE ) )  SetStatus( hwndView, L"Copied to %s", ( GetFileName( hwndView ) + sz ).c_str() );
	else  SetStatus( hwndView, L"Cannot copy the file. Error %u", GetLastError() );
}
```

## Insert a GUID

This example inserts a new GUID (UUID), which is different each time.

```cpp
#include <objbase.h>
#pragma comment( lib, "ole32.lib" )

void CMyFrame::OnCommand( HWND hwndView )
{
	GUID guid;
	WCHAR sz[40];
	if( SUCCEEDED( CoCreateGuid( &guid ) ) && StringFromGUID2( guid, sz, _countof( sz ) ) != 0 )  InsertText( hwndView, sz );
}
```

## Sum of the Selected Numbers

This example displays the number, the sum, and the average of the numbers in the selection on the status bar. The numbers can be in a text or in a table.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const std::wstring str = GetSelText( hwndView );
	double dSum = 0;
	int nCount = 0;
	for( LPCWSTR p = str.c_str(); *p != 0; ){
		const bool bDigit = iswdigit( *p ) || ( *p == L'-' && iswdigit( p[1] ) );
		if( !bDigit ){
			p++;
			continue;
		}
		LPWSTR pEnd;
		dSum += wcstod( p, &pEnd );
		nCount++;
		p = pEnd;
	}
	SetStatus( hwndView, L"%d numbers, sum %g, average %g", nCount, dSum, nCount == 0 ? 0 : dSum / nCount );
}
```

A comma ends a number, so `1,000` counts as two numbers.

## See Also

- [Useful Helper Functions (Tutorial)](helpers)
- [Find the Right Function](find_function)
- [Reading and Changing Text (Tutorial)](text)
- [Sample Plug-ins](../samples)
