# Editor\_ViewToLogical

지정한 위치의 표시 좌표를 논리 좌표로 변환합니다. 이 인라인 함수를 사용하거나 [EE\_VIEW\_TO\_LOGICAL](../message/ee_view_to_logical) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ViewToLogical( HWND hwnd, const POINT_PTR* pptView, POINT_PTR* pptLogical );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptView`

변환할 표시 좌표를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

`pptLogical`

변환된 논리 좌표를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 창의 맨 위에 있는 논리 줄을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptView, ptLogical;
	Editor_GetScrollPos( hwndView, &ptView );
	ptView.x = 0;
	Editor_ViewToLogical( hwndView, &ptView, &ptLogical );
	WCHAR sz[80];
	swprintf_s( sz, L"The first visible line is line %Id.", ptLogical.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
