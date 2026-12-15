# Editor\_SetScrollPos

스크롤 막대 위치를 지정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_SCROLL\_POS](../message/ee_set_scroll_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetScrollPos( HWND hwnd, POINT_PTR* pptPos );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`pptPos`

스크롤 막대 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 커서 위치는 변경되지 않습니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 버전

EmEditor Professional 버전 3.00 이상에서 지원됩니다.
