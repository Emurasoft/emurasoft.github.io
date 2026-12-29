# EE\_SET\_SCROLL\_POS

스크롤 막대의 위치를 지정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetScrollPos](../macro/editor_setscrollpos) 인라인 함수 또는 [Editor\_SetScrollPosEx](../macro/editor_setscrollposex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_SCROLL_POS
wParam = (WPARAM) (BOOL) bCanMoveCursor;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 매개 변수

`bCanMoveCursor`

이 매개 변수가 TRUE이고 [**스크롤링으로 커서 이동** 확인란](../../dlg/properties/scroll/index)가 선택되어 있으면 커서 위치도 이동합니다. 텍스트가 선택되어 있거나 빠른 보기 모드이면 커서 위치는 이동하지 않습니다. 이 매개 변수가 FALSE이면 커서 위치는 이동하지 않습니다.

`pptPos`

스크롤 막대 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. `y`는 아래로 스크롤한 표시 줄의 수이고, `x`는 오른쪽으로 스크롤한 열의 수입니다. 둘 다 0부터 시작합니다. 머리글 줄이 맨 위에 고정되어 있으면 그 줄 수를 `y`에 더해야 스크롤되는 첫 번째 표시 줄이 됩니다. 둘 중 하나가 음수이면 아무 일도 일어나지 않습니다. 끝을 넘는 위치는 끝으로 제한됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, bCanMoveCursor는 버전 5.00 이상에서 지원됩니다. 이전 버전에서는 bCanMoveCursor가 FALSE로 간주됩니다.
