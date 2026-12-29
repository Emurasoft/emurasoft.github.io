# Editor\_DocInfoEx

EmEditor에서 사용하는 정보 매개 변수 중 하나의 값을 가져오거나 설정합니다. 이 인라인 함수를 사용하거나 [EE\_INFO\_EX 메시지](../message/ee_info_ex)를 명시적으로 보낼 수 있습니다.

```cpp
LRESULT Editor_DocInfoEx( HWND hwnd, HEEDOC hDoc, UINT nCmd, LPARAM lParam );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmd`

가져오거나 설정할 매개 변수를 지정합니다. 명령 목록은 [`EE_INFO` 메시지](../message/ee_info)를 참조하십시오.

`hDoc`

대상 문서의 핸들을 지정합니다. NULL을 지정하면 현재 활성 문서가 대상이 됩니다. nCmd에 따라서는 이 매개 변수가 사용되지 않을 수 있습니다. 문서는 프레임 창에 아직 열려 있어야 합니다.

`lParam`

지정한 매개 변수에 따라 다릅니다.

## 반환 값

지정한 매개 변수에 따라 다릅니다.

## 예시

다음 예시는 열려 있는 모든 문서의 경로를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		WCHAR szPath[MAX_PATH] = { 0 };
		Editor_DocInfoEx( hwndView, hDoc, EI_GET_FILE_NAMEW, (LPARAM)szPath );
		str += szPath;
		str += L"\n";
	}
	MessageBoxW( hwndView, str.c_str(), L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 21.8 이상에서 지원됩니다.
