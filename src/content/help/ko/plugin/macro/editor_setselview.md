# Editor\_SetSelView

선택 영역의 시작 위치와 끝 위치를 변경합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SEL\_VIEW](../message/ee_set_sel_view) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetSelView( HWND hwnd, POINT_PTR* pptSelStart, POINT_PTR* pptSelEnd );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptSelStart`

선택 영역의 시작 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 표시 좌표로 지정합니다.

`pptSelEnd`

선택 영역의 끝 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 표시 좌표로 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 문서의 첫 번째 줄을 개행을 빼고 선택합니다. 위치는 표시 좌표입니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;   // 첫 번째 줄(0)
	POINT_PTR ptLogical = { (LONG_PTR)Editor_GetLineW( hwndView, &gli, NULL ) - 1, 0 };
	POINT_PTR ptStart = { 0, 0 };
	POINT_PTR ptEnd;
	Editor_LogicalToView( hwndView, &ptLogical, &ptEnd );   // 탭은 문자 하나이지만 여러 열이 될 수 있습니다
	Editor_SetSelView( hwndView, &ptStart, &ptEnd );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
