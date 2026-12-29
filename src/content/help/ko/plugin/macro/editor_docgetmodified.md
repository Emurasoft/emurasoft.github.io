# Editor\_DocGetModified

지정한 문서의 텍스트 수정 상태를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MODIFIED](../message/ee_get_modified) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_DocGetModified( HWND hwnd, int iDoc );
BOOL Editor_DocGetModified( HWND hwnd, HEEDOC hDoc );
```

`hDoc`을 사용하는 오버로드는 C++에서만 사용할 수 있습니다.

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`hDoc`

대상 문서의 핸들을 지정합니다. NULL을 지정하면 현재 활성 문서가 대상이 됩니다.

## 반환 값

텍스트가 수정되었으면 반환 값은 TRUE입니다. 텍스트가 수정되지 않았으면 반환 값은 FALSE입니다.

## 예시

다음 예시는 수정된 문서의 수를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int nModified = 0;
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_REAL_DOC_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		HEEDOC hDoc = (HEEDOC)Editor_Info( hwndView, EI_INDEX_TO_DOC_REAL, i );
		if( Editor_DocGetModified( hwndView, hDoc ) )  nModified++;
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%d of %d documents are modified.", nModified, nDocs );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
