# Editor\_DocInfo

EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. 이 인라인 함수를 사용하거나 [EE\_INFO](../message/ee_info) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
LRESULT Editor_DocInfo( HWND hwnd, int iDoc, WPARAM nCmd, LPARAM lParam );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmd`

가져오거나 설정할 매개 변수를 지정합니다. 명령 목록은 [EE\_INFO](../message/ee_info) 메시지를 참조하십시오.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭에 분할 창으로 표시된 두 문서가 있으면 그중 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`lParam`

지정한 매개 변수에 따라 다릅니다.

## 반환 값

지정한 매개 변수에 따라 다릅니다.

## 예시

다음 예시는 모든 탭에 있는 문서의 제목을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		WCHAR szTitle[MAX_PATH] = { 0 };
		Editor_DocInfo( hwndView, i, EI_GET_SHORT_TITLEW, (LPARAM)szTitle );
		str += szTitle;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
