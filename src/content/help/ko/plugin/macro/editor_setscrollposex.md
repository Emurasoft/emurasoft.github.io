# Editor\_SetScrollPosEx

스크롤 막대 위치를 지정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetScrollPosEx( HWND hwnd, POINT_PTR* pptPos, BOOL bCanMoveCursor );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptPos`

스크롤 막대 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. `y`는 아래로 스크롤한 표시 줄의 수이고, `x`는 오른쪽으로 스크롤한 열의 수입니다. 둘 다 0부터 시작합니다. 머리글 줄이 맨 위에 고정되어 있으면 그 줄 수를 `y`에 더해야 스크롤되는 첫 번째 표시 줄이 됩니다. 둘 중 하나가 음수이면 아무 일도 일어나지 않습니다. 끝을 넘는 위치는 끝으로 제한됩니다.

`bCanMoveCursor`

이 매개 변수가 TRUE이고 [**스크롤링으로 커서 이동** 확인란](../../dlg/properties/scroll/index)이 선택되어 있으면 커서 위치도 이동합니다. 텍스트가 선택되어 있거나 빠른 보기 모드이면 커서 위치는 이동하지 않습니다. 이 매개 변수가 FALSE이면 커서 위치는 이동하지 않습니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 한 페이지 아래로 스크롤합니다. **스크롤링으로 커서 이동** 확인란이 선택되어 있으면 커서도 같은 줄 수만큼 이동합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	SIZE_PTR sizePage;
	Editor_GetScrollPos( hwndView, &pt );
	Editor_GetPageSize( hwndView, &sizePage );
	pt.y += sizePage.cy;
	Editor_SetScrollPosEx( hwndView, &pt, TRUE );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
