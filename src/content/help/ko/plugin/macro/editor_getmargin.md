# Editor\_GetMargin

여백 크기를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_MARGIN](../message/ee_get_margin) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
UINT_PTR Editor_GetMargin( HWND hwnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

## 반환 값

현재 선택된 여백 크기를 반환합니다. 일반 줄의 여백 크기와 인용 줄의 여백 크기가 다르면 더 큰 여백이 반환됩니다. 창 크기로 줄 바꿈하는 경우 반환 값은 현재 창 크기에 따라 달라집니다.

줄 바꿈을 하지 않으면 반환 값은 여백이 아니며, 지금까지 표시된 가장 넓은 줄에 따라 달라집니다.

## 예시

다음 예시는 줄 바꿈이 되는 문자 수를 표시합니다. 줄 바꿈을 하는 경우에 사용하십시오.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[80];
	swprintf_s( sz, L"The margin is %Iu characters.", Editor_GetMargin( hwndView ) );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
