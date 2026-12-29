# 끌어다 놓은 파일 처리 (튜토리얼)

사용자가 창에 파일을 끌어다 놓으면 EmEditor가 그 파일을 엽니다. 플러그 인은 파일의 경로를 삽입하는 등 다른 작업을 할 수 있습니다. {{win}}

## EmEditor 대신 파일을 처리하려면

두 함수가 함께 작동합니다.

1. EmEditor가 `UseDroppedFiles`로 각 플러그 인에 묻습니다. 플러그 인 하나라도 TRUE를 반환하면 EmEditor는 파일을 열지 않습니다.
2. 그런 다음 EmEditor가 `EVENT_DROPPED`를 보냅니다. `Editor_GetDroppedFile`은 파일의 경로를 반환합니다.

다음 예시는 플러그 인이 켜져 있는 동안 파일의 경로를 삽입합니다. 사용자는 메뉴로 플러그 인을 켜고 끕니다.

```cpp
static bool s_bInsertPaths = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bInsertPaths = !s_bInsertPaths;
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bInsertPaths;
	return TRUE;
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return s_bInsertPaths;   // TRUE이면 EmEditor가 파일을 열지 않음
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) || !s_bInsertPaths )  return;

	std::wstring str;
	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( Editor_GetDroppedFile( hwndView, i, szPath ) ){
			str += szPath;
			str += L"\n";
		}
	}
	Editor_InsertStringW( hwndView, str.c_str(), true );
}
```

클래스에서 FALSE를 반환하는 `UseDroppedFiles` 함수를 다음 줄로 바꿉니다.

```cpp
BOOL UseDroppedFiles( HWND hwndView );
```

`UseDroppedFiles`가 FALSE를 반환해도 `EVENT_DROPPED`는 발생합니다. 이 경우에는 EmEditor도 파일을 엽니다.

## 일부 파일만 처리하려면

`UseDroppedFiles`에서는 경로를 알 수 없으므로 모든 파일에 대해 한꺼번에 결정해야 합니다. 플러그 인에 일부 파일만 필요하면 나머지 파일은 플러그 인에서 직접 여십시오.

다음 예시는 이미지를 Markdown 링크로 삽입하고, 다른 파일은 모두 엽니다.

```cpp
static bool IsImage( LPCWSTR pszPath )
{
	const std::wstring str = pszPath;
	const size_t i = str.rfind( L'.' );
	return i != std::wstring::npos && ( _wcsicmp( str.c_str() + i, L".png" ) == 0 || _wcsicmp( str.c_str() + i, L".jpg" ) == 0 );
}

BOOL CMyFrame::UseDroppedFiles( HWND hwndView )
{
	return TRUE;
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
	if( !( nEvent & EVENT_DROPPED ) )  return;

	const UINT nCount = Editor_GetDroppedFile( hwndView, -1, NULL );
	std::vector<std::wstring> aOthers;
	for( UINT i = 0; i < nCount; i++ ){
		WCHAR szPath[MAX_PATH] = { 0 };
		if( !Editor_GetDroppedFile( hwndView, i, szPath ) )  continue;
		if( IsImage( szPath ) ){
			const std::wstring str = std::wstring( L"![](" ) + szPath + L")\n";
			Editor_InsertStringW( hwndView, str.c_str(), true );
		}
		else {
			aOthers.push_back( szPath );
		}
	}
	for( const std::wstring& str : aOthers ){   // 다른 파일은 플러그 인이 직접 열어야 함
		LOAD_FILE_INFO_EX lfi = { 0 };
		lfi.cbSize = sizeof( lfi );
		lfi.nCP = CODEPAGE_UTF8;
		lfi.bDetectUnicode = TRUE;
		lfi.bDetectUTF8 = TRUE;
		lfi.nFlags = LFI_ALLOW_NEW_WINDOW;
		Editor_LoadFileW( hwndView, &lfi, str.c_str() );
	}
}
```

## 참조

- [Editor\_GetDroppedFile](../macro/editor_getdroppedfile)
- [EP\_USE\_DROPPED\_FILES](../plugin_message/ep_use_dropped_files)
- [이벤트 처리 (튜토리얼)](events)
