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
