# EE\_GET\_SCROLL\_POS

스크롤 막대의 현재 위치를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetScrollPos](../macro/editor_getscrollpos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 매개 변수

`pptPos`

스크롤 막대 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. `y`는 아래로 스크롤한 표시 줄의 수이고, `x`는 오른쪽으로 스크롤한 열의 수입니다. 둘 다 0부터 시작합니다. 머리글 줄이 맨 위에 고정되어 있으면 그 줄 수를 `y`에 더해야 스크롤되는 첫 번째 표시 줄이 됩니다.

## 반환 값

반환 값은 사용되지 않습니다.
