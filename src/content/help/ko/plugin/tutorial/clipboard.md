# 클립보드와 클립보드 기록 (튜토리얼)

플러그 인은 텍스트를 클립보드에 복사하고, 사용자가 복사한 텍스트를 읽고, EmEditor의 클립보드 기록을 사용할 수 있습니다. {{win}}

## 명령으로 복사하고 붙여 넣으려면

선택한 텍스트를 복사하거나 텍스트를 붙여 넣으려면 EmEditor의 명령을 실행하십시오. 복사는 `Editor_ExecCommand( hwndView, EEID_EDIT_COPY )`, 붙여넣기는 `Editor_ExecCommand( hwndView, EEID_EDIT_PASTE )`입니다. 메뉴의 명령과 같은 일을 합니다.

선택한 텍스트를 변경하기만 하려면 클립보드는 필요 없습니다. [`Editor_GetSelTextW`](../macro/editor_getseltextw)와 [`Editor_InsertW`](../macro/editor_insertw)를 사용하십시오. 그러면 사용자가 클립보드에 복사해 둔 내용이 사라지지 않습니다.

## 플러그 인의 텍스트를 복사하려면

다음 예시는 문서의 경로와 현재 줄의 번호를 `C:\Projects\main.cpp(12)`와 같은 형식으로 복사합니다.

```cpp
// 텍스트를 클립보드에 복사합니다. 다른 프로그램이 클립보드를 사용하고 있는 경우처럼 복사할 수 없으면 false를 반환합니다.
static bool SetClipboardText( HWND hwnd, const std::wstring& str )
{
	if( !OpenClipboard( hwnd ) )  return false;
	bool bResult = false;
	EmptyClipboard();
	const size_t cb = ( str.length() + 1 ) * sizeof( WCHAR );
	HGLOBAL hData = GlobalAlloc( GMEM_MOVEABLE, cb );
	if( hData != NULL ){
		memcpy( GlobalLock( hData ), str.c_str(), cb );
		GlobalUnlock( hData );
		if( SetClipboardData( CF_UNICODETEXT, hData ) != NULL )  bResult = true;   // 이제 이 메모리는 Windows가 소유함
		else GlobalFree( hData );
	}
	CloseClipboard();
	return bResult;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::vector<WCHAR> path( 32768 );
	STRING_BUF sb = { path.data(), (UINT)path.size() };
	Editor_Info( hwndView, EI_GET_FILE_NAME_EX, (LPARAM)&sb );
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );

	const std::wstring str = std::wstring( path.data() ) + L"(" + std::to_wstring( pt.y + 1 ) + L")";
	Editor_SetStatusW( hwndView, SetClipboardText( hwndView, str ) ? ( L"Copied: " + str ).c_str() : L"The Clipboard is in use." );
}
```

다른 프로그램도 클립보드를 사용하므로 `OpenClipboard`는 실패할 수 있습니다. 항상 반환 값을 확인하고, 가능한 한 빨리 `CloseClipboard`를 호출하십시오.

## 클립보드의 텍스트를 읽으려면

다음 예시는 클립보드의 텍스트를 한 줄로 붙여 넣습니다. 각 개행은 공백으로 바꿉니다. Windows 프로그램은 클립보드의 개행에 CR+LF(`\r\n`)를 사용합니다.

```cpp
// 클립보드의 텍스트를 반환합니다. 텍스트가 없으면 빈 문자열을 반환합니다.
static std::wstring GetClipboardText( HWND hwnd )
{
	std::wstring str;
	if( !IsClipboardFormatAvailable( CF_UNICODETEXT ) || !OpenClipboard( hwnd ) )  return str;
	HANDLE hData = GetClipboardData( CF_UNICODETEXT );   // 클립보드의 메모리이므로 해제하면 안 됨
	if( hData != NULL ){
		LPCWSTR psz = (LPCWSTR)GlobalLock( hData );
		if( psz != NULL ){
			str = psz;
			GlobalUnlock( hData );
		}
	}
	CloseClipboard();
	return str;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str = GetClipboardText( hwndView );
	for( size_t i = str.find( L"\r\n" ); i != std::wstring::npos; i = str.find( L"\r\n", i ) )  str.replace( i, 2, L" " );
	if( !str.empty() )  Editor_InsertW( hwndView, str.c_str(), true );
}
```

## 클립보드 기록을 사용하려면

EmEditor는 복사한 텍스트를 32개까지 보관합니다. 사용자는 [**클립보드 기록 표시** 명령](../../cmd/edit/clipboard_history)으로 그중 하나를 선택합니다. 플러그 인에서는 각 항목에 번호가 있으며, 0이 가장 최근 항목입니다.

다음 예시는 사용자가 마지막으로 복사한 텍스트 세 개를 복사한 순서대로 삽입합니다.

```cpp
// 클립보드 기록의 항목 하나를 가져옵니다. 0이 가장 최근 항목입니다.
static bool GetClip( HWND hwndView, UINT iPos, std::wstring& str )
{
	UINT nFlags = 0;
	const UINT nSize = Editor_GetClip( hwndView, NULL, 0, iPos, &nFlags );
	if( nSize == (UINT)-1 )  return false;   // 해당 항목이 없음
	std::vector<WCHAR> buf( nSize );
	nFlags = 0;
	Editor_GetClip( hwndView, buf.data(), nSize, iPos, &nFlags );
	str = buf.data();
	return true;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 3; i-- > 0; ){   // 세 항목 중 가장 오래된 것부터
		std::wstring str;
		if( GetClip( hwndView, i, str ) )  strAll += str + L"\n";
	}
	Editor_InsertW( hwndView, strAll.c_str(), true );
}
```

[`Editor_InsertClip`](../macro/editor_insertclip)은 항목을 추가합니다. 위치가 0이면 텍스트가 클립보드에도 복사됩니다. 다음 예시는 선택한 줄 중 비어 있지 않은 줄을 각각 기록에 추가합니다. 그러면 사용자는 각 줄을 서로 다른 위치에 삽입할 수 있습니다. 커서를 이동하고 [**클립보드 링 순환** 명령](../../cmd/edit/paste_history)을 실행하는 작업을 반복하면 매번 다음 줄이 삽입됩니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 선택한 텍스트가 없음
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );

	std::vector<std::wstring> aLines;
	WCHAR* pNext = NULL;
	for( WCHAR* p = wcstok_s( buf.data(), L"\r\n", &pNext ); p != NULL; p = wcstok_s( NULL, L"\r\n", &pNext ) ){
		aLines.push_back( p );
	}
	for( size_t i = aLines.size(); i-- > 0; ){   // 첫 번째 줄을 마지막에 추가하므로 첫 번째 줄이 가장 최근 항목이 됨
		Editor_InsertClip( hwndView, aLines[i].c_str(), 0, SEL_TYPE_CHAR );
	}
}
```

- 해당 위치에 이미 같은 텍스트가 있으면 `Editor_InsertClip`은 아무 일도 하지 않습니다.
- 기록이 비어 있으면 `Editor_GetClip`은 위치가 `(UINT)-1`(클립보드 자체)인 경우에도 -1을 반환합니다. 어떤 경우에도 클립보드를 읽으려면 위 예시의 `GetClipboardText` 함수를 사용하십시오.
- 기록에는 암호나 다른 개인적인 텍스트가 들어 있을 수 있습니다. 기록을 저장하거나 서비스로 보내지 마십시오.

## 참조

- [Editor\_GetClip](../macro/editor_getclip)
- [Editor\_InsertClip](../macro/editor_insertclip)
- [CLIP\_INFO](../structure/clip_info)
- [텍스트 읽기 및 변경 (튜토리얼)](text)
