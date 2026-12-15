# EE\_SET\_ANCHOR\_POS

선택 영역의 시작점을 설정합니다. 이 메시지를 명시적으로 보내거나 [Editor\_SetAnchorPos](../macro/editor_setanchorpos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_SET_ANCHOR_POS
wParam = (WPARAM) (int) nLogical;
lParam = (LPARAM) (POINT_PTR*) pptPos;
```

## 매개 변수

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |
| POS\_CELL | CSV 셀 단위 |

`pptPos`

선택 영역의 시작점을 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.
