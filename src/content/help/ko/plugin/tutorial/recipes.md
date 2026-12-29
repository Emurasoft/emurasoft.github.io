# 유용한 짧은 플러그 인 (튜토리얼)

이 페이지의 각 예시는 그대로 사용하거나 변경하여 사용할 수 있는 완전한 명령입니다. [첫 번째 플러그 인 (튜토리얼)](first_plugin)의 설명대로 프로젝트를 만들고, [유용한 도우미 함수 (튜토리얼)](helpers)의 `EditorHelpers.h` 파일을 추가한 다음, `MyPlugin.cpp`의 `OnCommand` 함수를 바꾸십시오. {{win}}

## 단어를 따옴표로 묶으려면

다음 예시는 선택한 텍스트를 따옴표로 묶습니다. 아무것도 선택하지 않았으면 커서 위치의 단어를 사용합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	if( GetSelText( hwndView ).empty() )  Editor_ExecCommand( hwndView, EEID_SELECT_WORD );   // 선택한 텍스트가 없으면 커서 위치의 단어를 사용
	const std::wstring str = GetSelText( hwndView );
	if( !str.empty() )  InsertText( hwndView, L"\"" + str + L"\"" );
}
```

## 숫자를 늘리려면

다음 예시는 커서 위치나 그 뒤에 있는 첫 번째 숫자에 1을 더합니다. 플러그 인에 키를 할당하면 그 키를 여러 번 눌러 숫자를 계속 늘릴 수 있습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const POINT_PTR pt = GetCursor( hwndView );
	const std::wstring str = GetLine( hwndView, pt.y );
	size_t nStart = str.find_first_of( L"0123456789", pt.x );
	if( nStart == std::wstring::npos )  return;
	while( nStart > 0 && str[nStart - 1] >= L'0' && str[nStart - 1] <= L'9' )  nStart--;   // 커서가 숫자 안에 있는 경우
	size_t nEnd = str.find_first_not_of( L"0123456789", nStart );
	if( nEnd == std::wstring::npos )  nEnd = str.length();
	if( nEnd - nStart > 18 )  return;   // 64비트 숫자로 나타내기에는 너무 큼

	MoveCursor( hwndView, nStart, pt.y );
	MoveCursor( hwndView, nEnd, pt.y, true );
	InsertText( hwndView, std::to_wstring( _wtoi64( str.c_str() + nStart ) + 1 ) );
	MoveCursor( hwndView, nStart, pt.y );   // 다음 실행을 위해 커서를 되돌림
}
```

숫자 앞의 빼기 기호는 무시되고, `007`처럼 앞에 붙은 0은 없어집니다.

## myFileName을 my\_file\_name으로 바꾸려면

다음 예시는 커서 위치의 이름을 카멜 케이스에서 스네이크 케이스로 바꾸거나 그 반대로 바꿉니다.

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

## 등호를 맞추려면

다음 예시는 각 줄의 첫 번째 등호가 같은 열에 오도록 선택한 줄에 공백을 삽입합니다. `EditorHelpers.h`의 `CManyChanges` 클래스는 모든 변경을 **실행 취소** 한 단계로 묶습니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.y > ptStart.y && ptEnd.x == 0 )  ptEnd.y--;   // 선택 영역이 이 줄 앞에서 끝남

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

이 예시는 등호 앞에 탭이 아닌 공백이 있고 문자의 너비가 모두 같다고 가정합니다.

## 헤더 파일을 열려면

다음 예시는 같은 폴더에 있는 C++ 파일과 헤더 파일 사이를 전환합니다. `main.cpp`에서는 `main.h`를 열고, `main.h`에서는 `main.cpp`를 엽니다.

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

## 파일의 복사본을 만들려면

다음 예시는 문서의 파일을 같은 폴더에 복사합니다. 복사본의 이름에는 `test.txt.20261231-093000.bak`과 같이 날짜와 시간이 추가됩니다. 복사본에는 저장된 파일의 내용이 들어 있으며, 아직 저장하지 않은 변경 내용은 들어 있지 않습니다.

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

## GUID를 삽입하려면

다음 예시는 새 GUID(UUID)를 삽입합니다. GUID는 매번 다릅니다.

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

## 선택한 숫자의 합계를 구하려면

다음 예시는 선택 영역에 있는 숫자의 개수, 합계 및 평균을 상태 표시줄에 표시합니다. 숫자는 일반 텍스트에 있어도 되고 표에 있어도 됩니다.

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

쉼표가 있으면 숫자가 거기서 끝나므로 `1,000`은 숫자 두 개로 계산됩니다.

## 참조

- [유용한 도우미 함수 (튜토리얼)](helpers)
- [작업에 맞는 함수 찾기](find_function)
- [텍스트 읽기 및 변경 (튜토리얼)](text)
- [샘플 플러그 인](../samples)
