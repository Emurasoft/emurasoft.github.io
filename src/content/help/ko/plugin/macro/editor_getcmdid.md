# Editor\_GetCmdID

플러그 인 명령 ID를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_CMD\_ID](../message/ee_get_cmd_id) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT Editor_GetCmdID( HWND hwnd, HINSTANCE hInstance );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`hInstance`

플러그 인 인스턴스 핸들을 지정합니다.

## 반환 값

이 플러그 인을 실행하는 명령 ID를 반환합니다.

## 예시

다음 예시는 **플러그 인** 메뉴에서 플러그 인의 위치를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nID = Editor_GetCmdID( hwndView, EEGetInstanceHandle() );
	WCHAR sz[80];
	swprintf_s( sz, L"The command ID is %u. This is plug-in %u.", nID, nID - EEID_PLUG_IN1 + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
