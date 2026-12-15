# EE\_GET\_SCROLL\_POS

스크롤 막대의 현재 위치를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetScrollPos](../macro/editor_getscrollpos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SCROLL_POS
wParam = 0;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 매개 변수

`pptPos`

스크롤 막대 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.
