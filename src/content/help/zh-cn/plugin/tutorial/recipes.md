# 实用的小插件 (教程)

本页的每个示例都是一个完整的命令，你可以直接使用，也可以进行修改。请按照[你的第一个插件 (教程)](first_plugin)中的说明创建项目，添加[实用的辅助函数 (教程)](helpers)中的文件 `EditorHelpers.h`，然后替换 `MyPlugin.cpp` 中的函数 `OnCommand`。 {{win}}

## 给单词加上引号

此示例在所选文本的两侧加上引号。如果没有选择任何内容，则使用光标处的单词。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );   // 没有选择任何内容时，使用光标处的单词
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, L"\"" + str + L"\"" );
}
```

## 增大数字

此示例将光标处或光标之后的第一个数字加 1。如果为插件分配了快捷键，可以多次按该键来继续增大数字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const POINT_PTR pt = GetCursor( hwndView );
	const std::wstring str = GetLine( hwndView, pt.y );
	size_t nStart = str.find_first_of( L"0123456789", pt.x );
	if( nStart == std::wstring::npos )  return;
	while( nStart > 0 && str[nStart - 1] >= L'0' && str[nStart - 1] <= L'9' )  nStart--;   // 光标位于数字中间时
	size_t nEnd = str.find_first_not_of( L"0123456789", nStart );
	if( nEnd == std::wstring::npos )  nEnd = str.length();
	if( nEnd - nStart > 18 )  return;   // 对 64 位数字来说太大

	MoveCursor( hwndView, nStart, pt.y );
	MoveCursor( hwndView, nEnd, pt.y, true );
	InsertText( hwndView, std::to_wstring( _wtoi64( str.c_str() + nStart ) + 1 ) );
	MoveCursor( hwndView, nStart, pt.y );   // 为下一次运行做好准备
}
```

数字前面的减号会被忽略，开头的零（例如 `007` 中的零）会丢失。

## 将 myFileName 更改为 my\_file\_name

此示例将光标处的名称从驼峰命名法 (camel case) 转换为蛇形命名法 (snake case)，或者反过来转换。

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

## 对齐等号

此示例在所选的行中插入空格，使每行的第一个等号位于同一列。`EditorHelpers.h` 的类 `CManyChanges` 会合并所有更改，因此只需 **撤消** 一次。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.y > ptStart.y && ptEnd.x == 0 )  ptEnd.y--;   // 选区在此行之前结束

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

此示例假定等号之前是空格而不是制表符，并且所有字符的宽度相同。

## 打开头文件

此示例在同一文件夹中的 C++ 文件和它的头文件之间切换。在 `main.cpp` 中会打开 `main.h`，在 `main.h` 中会打开 `main.cpp`。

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

## 创建文件的副本

此示例将文档的文件复制到同一文件夹中。副本的名称中会加上日期和时间，例如 `test.txt.20261231-093000.bak`。副本包含的是已保存的文件，不包含尚未保存的更改。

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

此示例插入一个新的 GUID (UUID)，每次插入的值都不同。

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

## 计算所选数字的总和

此示例在状态栏上显示选区中数字的个数、总和和平均值。这些数字可以在普通文本中，也可以在表格中。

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

逗号表示一个数字的结束，因此 `1,000` 会被算作两个数字。

## 另请参阅

- [实用的辅助函数 (教程)](helpers)
- [查找合适的函数](find_function)
- [读取和更改文本 (教程)](text)
- [示例插件](../samples)
