# 實用的簡短外掛程式 (教學)

本頁的每個範例都是完整的命令，您可以直接使用，也可以加以修改。請依照[您的第一個外掛程式 (教學)](first_plugin)的說明建立專案，加入[實用的輔助函式 (教學)](helpers)的 `EditorHelpers.h` 檔案，然後取代 `MyPlugin.cpp` 中的 `OnCommand` 函式。 {{win}}

## 在單字前後加上引號

此範例會在選取的文字前後加上引號。如果沒有選取任何文字，則會使用游標處的單字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );   // 未選取文字：使用游標處的單字
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, L"\"" + str + L"\"" );
}
```

## 將數字加 1

此範例會將游標處或游標之後的第一個數字加 1。如果為外掛程式指定了快速鍵，可以連續按下按鍵，讓數字繼續增加。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const POINT_PTR pt = GetCursor( hwndView );
	const std::wstring str = GetLine( hwndView, pt.y );
	size_t nStart = str.find_first_of( L"0123456789", pt.x );
	if( nStart == std::wstring::npos )  return;
	while( nStart > 0 && str[nStart - 1] >= L'0' && str[nStart - 1] <= L'9' )  nStart--;   // 游標位於數字中間時
	size_t nEnd = str.find_first_not_of( L"0123456789", nStart );
	if( nEnd == std::wstring::npos )  nEnd = str.length();
	if( nEnd - nStart > 18 )  return;   // 對 64 位元的數字來說太大

	MoveCursor( hwndView, nStart, pt.y );
	MoveCursor( hwndView, nEnd, pt.y, true );
	InsertText( hwndView, std::to_wstring( _wtoi64( str.c_str() + nStart ) + 1 ) );
	MoveCursor( hwndView, nStart, pt.y );   // 為下一次執行做好準備
}
```

數字前面的減號會被忽略，而開頭的零 (例如 `007`) 會消失。

## 將 myFileName 變更為 my\_file\_name

此範例會將游標處的名稱從駝峰式命名 (camel case) 變更為蛇形命名 (snake case)，或變更回來。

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

## 對齊等號

此範例會在選取的行中插入空格，讓每一行的第一個等號位於相同的欄。`EditorHelpers.h` 的 `CManyChanges` 類別會將所有變更合併為一次 **復原**。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.y > ptStart.y && ptEnd.x == 0 )  ptEnd.y--;   // 選取範圍在這一行之前結束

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

此範例假設等號前面是空格，而不是 Tab，並且所有字元的寬度都相同。

## 開啟標頭檔

此範例會在相同資料夾中的 C++ 檔案和其標頭檔之間切換。在 `main.cpp` 中會開啟 `main.h`，在 `main.h` 中會開啟 `main.cpp`。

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

## 建立檔案的複本

此範例會將文件的檔案複製到相同的資料夾。複本的名稱會加上日期和時間，例如 `test.txt.20261231-093000.bak`。複本包含已儲存的檔案內容，不包含尚未儲存的變更。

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

## 插入 GUID

此範例會插入新的 GUID (UUID)，每次的值都不同。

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

## 計算選取的數字的總和

此範例會在狀態列上顯示選取範圍中數字的個數、總和和平均值。數字可以在一般文字中，也可以在表格中。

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

逗號會結束一個數字，因此 `1,000` 會算作兩個數字。

## 另請參閱

- [實用的輔助函式 (教學)](helpers)
- [尋找合適的函式](find_function)
- [讀取和變更文字 (教學)](text)
- [範例外掛程式](../samples)
