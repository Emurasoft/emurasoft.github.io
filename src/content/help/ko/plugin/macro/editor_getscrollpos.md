# Editor\_GetScrollPos

스크롤 막대의 현재 위치를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SCROLL\_POS](../message/ee_get_scroll_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_GetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptPos`

스크롤 막대 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 문서를 아래로 10줄 스크롤합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetScrollPos( hwndView, &pt );
	pt.y += 10;
	Editor_SetScrollPos( hwndView, &pt );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
