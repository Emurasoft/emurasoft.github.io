# Editor\_ShowTip

도구 설명을 표시하거나 숨깁니다. 이 인라인 함수를 사용하거나 [EE\_SHOW\_TIP](../message/ee_show_tip) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ShowTip( HWND hwnd, TIP_INFO* pTipInfo );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pTipInfo`

[TIP\_INFO](../structure/tip_info) 구조체에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 커서 위치에 도구 설명을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	TIP_INFO ti = { 0 };
	ti.cbSize = sizeof( ti );
	ti.pszTip = L"This is a tooltip.";
	ti.nFlags = SHOW_TIP_CURRENT_CARET;
	Editor_ShowTip( hwndView, &ti );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 16.9 이상에서 지원됩니다.
