# Editor\_DocSetConfigW

지정한 문서를 유니코드 문자열로 지정한 구성으로 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CONFIGW](../message/ee_set_configw) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
BOOL Editor_DocSetConfigW( HWND hwnd, int iDoc, LPWSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`iDoc`

대상 문서가 있는 탭의 0부터 시작하는 인덱스를 지정합니다. 탭의 분할 창에 두 문서가 있으면 활성 문서가 대상이 됩니다. -1을 지정하면 현재 활성 문서가 대상이 됩니다.

`szConfigName`

구성을 유니코드 문자열로 지정합니다.

## 반환 값

지정한 구성이 존재하고 선택되면 반환 값은 TRUE입니다. 그렇지 않으면 반환 값은 FALSE입니다.

## 예시

다음 예시는 모든 탭에 있는 문서의 구성을 Text로 변경합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = L"Text";
	const int nDocs = (int)Editor_Info( hwndView, EI_GET_DOC_COUNT, FLAG_TAB_INDEX );
	for( int i = 0; i < nDocs; i++ ){
		Editor_DocSetConfigW( hwndView, i, szConfig );
	}
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
