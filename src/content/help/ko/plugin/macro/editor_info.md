# Editor\_Info

EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. 이 인라인 함수를 사용하거나 [EE\_INFO](../message/ee_info) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
LRESULT Editor_Info( HWND hwnd, WPARAM nCmd, LPARAM lParam );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmd`

가져오거나 설정할 매개 변수를 지정합니다. 명령 목록은 [EE\_INFO](../message/ee_info) 메시지를 참조하십시오.

`lParam`

지정한 매개 변수에 따라 다릅니다.

## 반환 값

지정한 매개 변수에 따라 다릅니다.

## 예시

다음 예시는 문서의 경로, 인코딩 및 개행 종류를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	Editor_Info( hwndView, EI_GET_FILE_NAMEW, (LPARAM)szPath );
	const int nCP = (int)Editor_Info( hwndView, EI_GET_ENCODE, 0 );
	const int nNewline = (int)Editor_Info( hwndView, EI_GET_NEWLINE_CODE, 0 );

	LPCWSTR pszNewline = L"mixed";
	if( nNewline == FLAG_CR_AND_LF )  pszNewline = L"CR+LF";
	if( nNewline == FLAG_CR_ONLY )  pszNewline = L"CR";
	if( nNewline == FLAG_LF_ONLY )  pszNewline = L"LF";

	WCHAR sz[MAX_PATH + 100];
	swprintf_s( sz, L"Path: %s\nEncoding: %d\nNewline: %s", szPath, nCP, pszNewline );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다.
