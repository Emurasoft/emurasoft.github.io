# EE\_GET\_CARET\_POS

현재 커서 위치를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetCaretPos](../macro/editor_getcaretpos) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_CARET_POS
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
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시) |

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

POS\_VIEW, POS\_LOGICAL\_A 또는 POS\_LOGICAL\_W에는 다음 플래그 중 하나를 조합할 수도 있습니다.

| 값 | 의미 |
| --- | --- |
| POS\_WANT\_X | 커서 위치의 x 좌표를 반환합니다. |
| POS\_WANT\_Y | 커서 위치의 y 좌표를 반환합니다. |

`pptPos`

현재 커서 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 이 매개 변수는 NULL일 수 없습니다.

## 반환 값

`nLogical`에 POS\_WANT\_X 또는 POS\_WANT\_Y가 포함되어 있으면 반환 값은 커서 위치의 x 또는 y 좌표입니다(빠른 보기 모드에서는 0). 그 외의 경우 반환 값은 사용되지 않습니다.
