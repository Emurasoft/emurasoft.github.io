# Editor\_GetConfigW

선택된 구성 이름을 유니코드 문자열로 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CONFIGW](../message/ee_get_configw) 메시지를 명시적으로 보낼 수 있습니다.

탭 열 수와 같은 구성의 속성을 읽는 방법은 [EmEditor의 설정 (튜토리얼)](../tutorial/editor_settings)을 참조하십시오.

```cpp
void Editor_GetConfigW( HWND hwnd, LPWSTR szConfigName );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`szConfigName`

구성 이름을 받을 버퍼를 지정합니다. 버퍼의 크기는 워드 단위로 최소 MAX\_CONFIG\_NAME이어야 합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 문서의 구성 이름을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szConfig[MAX_CONFIG_NAME] = { 0 };
	Editor_GetConfigW( hwndView, szConfig );
	MessageBoxW( hwndView, szConfig, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
