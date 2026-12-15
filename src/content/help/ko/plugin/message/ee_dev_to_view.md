# EE\_DEV\_TO\_VIEW

지정한 위치의 장치(클라이언트) 좌표를 표시 좌표로 변환합니다. 이 메시지를 명시적으로 보내거나 [Editor\_DevToView](../macro/editor_devtoview) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_DEV_TO_VIEW
wParam = (WPARAM) (POINT_PTR*) pptDev;
lParam = (LPARAM) (POINT_PTR*) pptView;
```

## 매개 변수

`pptDev`

변환할 장치 좌표를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

`pptView`

변환된 표시 좌표를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.
