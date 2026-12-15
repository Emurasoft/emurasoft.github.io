# EE\_SET\_SEL\_VIEW

선택 영역의 시작 위치와 끝 위치를 변경합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetSelView](../macro/editor_setselview) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_SEL_VIEW
wParam = (WPARAM) (POINT_PTR*) pptSelStart;
lParam = (LPARAM) (POINT_PTR*) pptSelEnd;
```

## 매개 변수

`pptSelStart`

선택 영역의 시작 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 표시 좌표로 지정합니다.

`pptSelEnd`

선택 영역의 끝 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 위치는 표시 좌표로 지정합니다.

## 반환 값

반환 값은 사용되지 않습니다.
