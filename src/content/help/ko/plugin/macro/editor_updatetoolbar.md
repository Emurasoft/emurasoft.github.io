# Editor\_UpdateToolbar

도구 모음의 버튼 상태를 업데이트합니다. 이 인라인 함수를 사용하거나 [EE\_UPDATE\_TOOLBAR](../message/ee_update_toolbar) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_UpdateToolbar( HWND hwnd, UINT nCmdID );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nCmdID`

버튼의 명령 ID를 지정합니다. EmEditor는 이 값과 관계없이 모든 도구 모음 버튼의 상태를 업데이트합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 플러그 인을 켜고 끄는 명령으로 만듭니다. 상태가 변경되면 EmEditor가 `QueryStatus`를 다시 호출하여 버튼을 업데이트합니다.

```cpp
static bool s_bOn = false;

void CMyFrame::OnCommand( HWND hwndView )
{
	s_bOn = !s_bOn;
	Editor_UpdateToolbar( hwndView, EEGetCmdID() );
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = s_bOn;
	return TRUE;
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
