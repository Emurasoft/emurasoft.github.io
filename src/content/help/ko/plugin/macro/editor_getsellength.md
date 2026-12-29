# Editor\_GetSelLength

선택한 텍스트의 길이를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_LENGTH](../message/ee_get_sel_length) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetSelLength( HWND hwnd, size_t nMaxLen = 0 );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nMaxLen`

최대 길이를 지정합니다. 길이가 이 값을 넘으면 이 값이 반환됩니다. 이 매개 변수가 0이거나 생략되면 길이에 제한이 없습니다. 다중 선택이 있으면 반환 값이 이 값보다 클 수 있습니다. 빠른 보기 모드에서 67,108,864개를 넘는 문자가 선택되어 있으면 이 값이 반환되므로, 이 매개 변수가 0이면 반환 값은 0입니다.

## 반환 값

반환 값은 선택한 텍스트의 길이입니다.

## 예시

다음 예시는 선택한 문자의 수를 상태 표시줄에 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"%Iu characters are selected.", Editor_GetSelLength( hwndView ) );
	Editor_SetStatusW( hwndView, sz );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 26.1 이상에서 지원됩니다.
