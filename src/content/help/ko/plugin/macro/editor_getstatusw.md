# Editor\_GetStatusW

상태 표시줄에 마지막으로 표시된 메시지를 유니코드 문자열로 가져옵니다. EmEditor가 파일을 연 후 표시하는 파일의 크기와 줄 수는 가져오지 않습니다. 이 인라인 함수를 사용하거나 [EE\_GET\_STATUSW 메시지](../message/ee_get_statusw)를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetStatusW( HWND hwnd, LPCWSTR szStatus, UINT_PTR nBufSize );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nBufSize`

종료 null 문자를 포함하여 문자열을 받을 버퍼의 크기를 문자 단위로 지정합니다. `szStatus`가 NULL이면 0을 지정할 수 있습니다. 버퍼 크기가 충분하지 않으면 `szStatus`는 문자열을 받지 않습니다.

`szStatus`

문자열을 받을 버퍼를 지정합니다. NULL을 지정하면 문자열을 받기에 충분한 버퍼의 크기를 반환합니다.

## 반환 값

종료 null 문자를 포함하여 문자열을 받기에 충분한 버퍼의 크기를 문자 단위로 반환합니다. 상태 표시줄이 숨겨져 있으면 반환 값은 0입니다.

## 예시

다음 예시는 상태 표시줄의 텍스트를 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[260] = { 0 };
	Editor_GetStatusW( hwndView, sz, _countof( sz ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
