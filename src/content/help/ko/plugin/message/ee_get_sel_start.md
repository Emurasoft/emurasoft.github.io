# EE\_GET\_SEL\_START

선택 영역의 시작 문자 위치를 가져옵니다. 이 메시지를 명시적으로 보내거나 [Editor\_GetSelStart](../macro/editor_getselstart) 인라인 함수를 사용할 수 있습니다.

```cpp
EE_GET_SEL_START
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
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리 좌표) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시 좌표) |

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

`pptPos`

선택 영역의 시작 문자 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 아무것도 선택되지 않은 경우 커서 위치가 반환됩니다. 다중 선택이 있으면 첫 번째 선택 영역의 시작과 마지막 선택 영역의 끝이 반환됩니다. 각 선택 영역을 가져오려면 [Editor\_GetMultiSel](../macro/editor_getmultisel)을 사용하십시오.

셀 선택 모드에서 선택한 첫 번째 셀과 마지막 셀을 가져오려면 POS\_CELL\_LOGICAL 또는 POS\_CELL\_VIEW를 사용하십시오. 다른 값을 지정하면 커서 위치가 반환됩니다.

## 반환 값

반환 값은 사용되지 않습니다.
