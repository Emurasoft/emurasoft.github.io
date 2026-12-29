# 유용한 도우미 함수 (튜토리얼)

EmEditor의 많은 함수는 구조체가 필요하거나, 버퍼를 준비하기 위해 두 번 호출해야 합니다. 이 헤더 파일을 사용하면 가장 자주 하는 작업을 짧은 코드로 쓸 수 있습니다. 프로젝트에 복사하여 사용하십시오. {{win}}

## 헤더 파일

다음 코드를 프로젝트 폴더에 `EditorHelpers.h`로 저장합니다. `MyPlugin.cpp`에서 `#include "MyPlugin.h"` 아래에 `#include "EditorHelpers.h"`를 추가합니다.

```cpp
#pragma once
#include <string>
#include <vector>
#include <stdarg.h>

// 문서의 전체 텍스트
inline std::wstring GetText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 선택한 텍스트 또는 빈 문자열
inline std::wstring GetSelText( HWND hwnd )
{
	const UINT_PTR n = Editor_GetSelTextW( hwnd, 0, NULL );
	std::vector<WCHAR> buf( n + 1 );
	Editor_GetSelTextW( hwnd, n + 1, buf.data() );
	return buf.data();
}

// 개행을 뺀 한 줄. 첫 번째 줄은 0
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

// 줄 수
inline UINT_PTR GetLineCount( HWND hwnd )
{
	return Editor_GetLines( hwnd, POS_LOGICAL_W );
}

// 텍스트를 삽입하거나 선택한 텍스트를 바꿉니다. 뒤의 텍스트는 덮어쓰지 않습니다
inline void InsertText( HWND hwnd, const std::wstring& str )
{
	Editor_InsertW( hwnd, str.c_str(), true );
}

inline void SelectAll( HWND hwnd )
{
	Editor_ExecCommand( hwnd, EEID_EDIT_SELECT_ALL );
}

// 커서의 위치. 첫 번째 줄과 첫 번째 열은 0
inline POINT_PTR GetCursor( HWND hwnd )
{
	POINT_PTR pt = { 0 };
	Editor_GetCaretPos( hwnd, POS_LOGICAL_W, &pt );
	return pt;
}

// 커서를 이동하거나 새 위치까지 텍스트를 선택
inline void MoveCursor( HWND hwnd, LONG_PTR x, LONG_PTR y, bool bSelect = false )
{
	POINT_PTR pt = { x, y };
	Editor_SetCaretPosEx( hwnd, POS_LOGICAL_W, &pt, bSelect );
}

// 파일의 전체 경로. 새 문서에는 이름만 있음(예: 제목 없음-1)
inline std::wstring GetFilePath( HWND hwnd )
{
	std::vector<WCHAR> buf( 32768 );   // Windows 경로의 최대 길이
	STRING_BUF sb = { buf.data(), (UINT)buf.size() };
	Editor_Info( hwnd, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	return buf.data();
}

// 폴더를 뺀 문서의 이름
inline std::wstring GetFileName( HWND hwnd )
{
	const std::wstring str = GetFilePath( hwnd );
	return str.substr( str.find_last_of( L'\\' ) + 1 );
}

// printf 형식으로 상태 표시줄에 텍스트를 표시
inline void SetStatus( HWND hwnd, LPCWSTR pszFormat, ... )
{
	WCHAR sz[500];
	va_list args;
	va_start( args, pszFormat );
	_vsnwprintf_s( sz, _countof( sz ), _TRUNCATE, pszFormat, args );
	va_end( args );
	Editor_SetStatusW( hwnd, sz );
}

// 개체가 있는 동안 모든 변경을 실행 취소 한 번으로 묶고 화면을 다시 그리지 않음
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

## 예시

다음 예시는 선택한 텍스트를 대문자로 바꿉니다. 선택한 텍스트가 없으면 문서 전체를 대문자로 바꿉니다.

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

다음 예시는 비어 있지 않은 각 줄의 시작 부분에 "- "를 삽입합니다. `changes` 개체가 함수의 끝까지 존재하므로 **실행 취소**를 한 번만 하면 모든 변경이 취소됩니다.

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

## 참고

- `hwnd`에는 보기의 창과 프레임의 창을 모두 사용할 수 있습니다. 프레임이면 함수가 활성 문서에 적용됩니다.
- 이 함수들은 텍스트를 복사합니다. 문서가 매우 크면 `GetText`를 호출하지 말고 한 줄씩 읽으십시오. [큰 파일 다루기 (튜토리얼)](large_files)을 참조하십시오.
- `GetText`와 `GetSelText`는 개행을 문서에 있는 그대로 반환합니다.
- `GetText`는 CSV 문서의 머리글 줄과 필터로 숨겨진 줄도 반환하지만, `SelectAll`은 이러한 줄을 선택하지 않습니다. 문서에 이러한 줄이 있으면 이 방법으로 전체 텍스트를 바꾸지 마십시오.

## 참조

- [텍스트 읽기 및 변경 (튜토리얼)](text)
- [줄 다루기 (튜토리얼)](lines)
- [매크로에서 플러그 인으로 (튜토리얼)](from_macro)
- [유용한 짧은 플러그 인 (튜토리얼)](recipes)
