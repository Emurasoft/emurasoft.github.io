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
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리 좌표) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시 좌표) |

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

`pptPos`

선택 영역의 시작점을 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

성공하면 `S_OK`를 반환합니다. `pptPos`가 NULL이거나, POS\_CELL\_LOGICAL 또는 POS\_CELL\_VIEW를 지정했는데 문서가 CSV 모드가 아니면 `E_INVALIDARG`를 반환합니다.

## 버전

EmEditor Professional 버전 4.03 이상에서 지원됩니다.
