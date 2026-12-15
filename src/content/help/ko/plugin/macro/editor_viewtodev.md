# Editor\_ViewToDev

지정한 위치의 표시 좌표를 장치(클라이언트) 좌표로 변환합니다. 이 인라인 함수를 사용하거나 [EE\_VIEW\_TO\_DEV](../message/ee_view_to_dev) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_ViewToDev( HWND hwnd, POINT_PTR* pptView, POINT_PTR* pptDev );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptView`

변환할 표시 좌표를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

`pptDev`

변환된 장치 좌표를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 지정한 위치가 유효하지 않거나 화면 사각형에서 매우 멀리 떨어져 있으면 이 구조체의 x 또는 y 값이 LONG\_PTR\_MIN 또는 LONG\_PTR\_MAX가 될 수 있습니다.

## 반환 값

반환 값은 사용되지 않습니다.
