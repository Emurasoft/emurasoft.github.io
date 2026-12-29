# EE\_SET\_SCROLL\_POS

스크롤 막대의 위치를 지정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetScrollPos](../macro/editor_setscrollpos) 인라인 함수 또는 [Editor\_SetScrollPosEx](../macro/editor_setscrollposex) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_SCROLL_POS
wParam = (WPARAM) (BOOL) bCanMoveCursor;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 매개 변수

`bCanMoveCursor`

이 매개 변수가 TRUE이고 [**스크롤링으로 커서 이동** 체크 박스](../../dlg/properties/scroll/index)가 선택되어 있으면 커서 위치도 이동합니다. 텍스트가 선택되어 있거나 빠른 보기 모드이면 커서 위치는 이동하지 않습니다. 이 매개 변수가 FALSE이면 커서 위치는 이동하지 않습니다.

`pptPos`

스크롤 막대 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다. 단, bCanMoveCursor는 버전 5.00 이상에서 지원됩니다. 이전 버전에서는 bCanMoveCursor가 FALSE로 간주됩니다.
