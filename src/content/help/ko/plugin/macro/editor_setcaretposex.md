# Editor\_SetCaretPosEx

커서 위치를 이동하고 필요에 따라 선택 영역을 확장합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
HRESULT Editor_SetCaretPosEx( HWND hwnd, int nLogical, POINT_PTR* pptPos, BOOL bExtend );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogical`

다음 값 중 하나를 지정합니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리 좌표) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시 좌표) |
| POS\_SCROLL\_ALWAYS | POS\_SCROLL\_CENTER 또는 POS\_SCROLL\_TOP과 함께 사용하면 현재 커서 위치가 이미 보이는 경우에도 커서 위치가 이동합니다. |
| POS\_SCROLL\_CENTER | 커서 위치가 창의 가운데 근처가 됩니다. |
| POS\_SCROLL\_DONT\_CARE | 커서 위치가 스크롤이 최소가 되는 위치가 됩니다. |
| POS\_SCROLL\_TOP | 커서 위치가 창의 맨 위가 됩니다. |

`pptPos`

커서 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

`bExtend`

현재 선택 영역을 확장할지 여부를 결정합니다. `bExtend`가 TRUE이면 선택 영역의 활성 끝이 그 위치로 이동하고 기준 끝은 그대로 유지됩니다. 그렇지 않으면 양쪽 끝이 모두 지정한 위치로 이동합니다.

## 반환 값

성공하면 `S_OK`를 반환합니다. 지정한 위치가 잘못된 경우 `E_INVALIDARG`를 반환합니다.

## 버전

버전 4.03 이상에서 지원됩니다. 단, POS\_SCROLL\_DONT\_CARE, POS\_SCROLL\_CENTER, POS\_SCROLL\_TOP 플래그는 버전 6.00 이상에서 지원됩니다. POS\_SCROLL\_ALWAYS는 버전 7.00.4 이상에서 지원됩니다.
