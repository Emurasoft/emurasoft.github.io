# 短くて便利なプラグインの例 (チュートリアル)

このページの例は、どれもそのまま使用したり、変更して使用したりできる完全なコマンドです。[最初のプラグインを作成する (チュートリアル)](first_plugin)の手順でプロジェクトを作成し、[便利な補助関数を使用する (チュートリアル)](helpers)の `EditorHelpers.h` ファイルを追加して、`MyPlugin.cpp` の `OnCommand` 関数を置き換えてください。 {{win}}

## 単語を引用符で囲む

次の例では、選択した文字列を引用符で囲みます。何も選択されていない場合は、カーソル位置の単語を囲みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );   // 選択されていない場合は、カーソル位置の単語
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, L"\"" + str + L"\"" );
}
```

## 数値を増やす

次の例では、カーソルの位置以降にある最初の数値に 1 を加えます。プラグインにキーを割り当てると、キーを押すたびに数値が 1 ずつ増えます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const POINT_PTR pt = GetCursor( hwndView );
	const std::wstring str = GetLine( hwndView, pt.y );
	size_t nStart = str.find_first_of( L"0123456789", pt.x );
	if( nStart == std::wstring::npos )  return;
	while( nStart > 0 && str[nStart - 1] >= L'0' && str[nStart - 1] <= L'9' )  nStart--;   // カーソルが数値の途中にある場合
	size_t nEnd = str.find_first_not_of( L"0123456789", nStart );
	if( nEnd == std::wstring::npos )  nEnd = str.length();
	if( nEnd - nStart > 18 )  return;   // 64 ビットの数値には大きすぎる

	MoveCursor( hwndView, nStart, pt.y );
	MoveCursor( hwndView, nEnd, pt.y, true );
	InsertText( hwndView, std::to_wstring( _wtoi64( str.c_str() + nStart ) + 1 ) );
	MoveCursor( hwndView, nStart, pt.y );   // 次の実行に備える
}
```

数値の前のマイナス記号は無視されます。また、`007` のような先頭の 0 は失われます。

## myFileName を my\_file\_name に変更する

次の例では、カーソル位置の名前を、キャメル ケースからスネーク ケースに、またはその逆に変更します。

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

## 等号の位置をそろえる

次の例では、選択した各行に空白を挿入して、行の最初の等号が同じ桁に並ぶようにします。`EditorHelpers.h` の `CManyChanges` クラスを使用すると、1 回の「元に戻す」ですべての変更を元に戻せます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.y > ptStart.y && ptEnd.x == 0 )  ptEnd.y--;   // 選択範囲はこの行の前で終わっている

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

この例は、等号の前にタブがなく、すべての文字の幅が同じであることを前提としています。

## ヘッダー ファイルを開く

次の例では、同じフォルダーにある C++ ファイルとそのヘッダー ファイルを切り替えます。`main.cpp` では `main.h` を開き、`main.h` では `main.cpp` を開きます。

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

## ファイルのコピーを作成する

次の例では、文書のファイルを同じフォルダーにコピーします。コピーの名前には、`test.txt.20261231-093000.bak` のように日付と時刻が付きます。コピーされるのは保存済みのファイルなので、まだ保存していない変更は含まれません。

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

## GUID を挿入する

次の例では、新しい GUID (UUID) を挿入します。GUID は、毎回異なる値になります。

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

## 選択した数値を合計する

次の例では、選択範囲にある数値の個数、合計、平均をステータス バーに表示します。数値は、文章の中にあっても、表の中にあってもかまいません。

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

コンマは数値の区切りとして扱われるため、`1,000` は 2 つの数値として数えられます。

## 関連項目

- [便利な補助関数を使用する (チュートリアル)](helpers)
- [使用する関数を探す](find_function)
- [文字列を取得、変更する (チュートリアル)](text)
- [サンプル プラグイン](../samples)
