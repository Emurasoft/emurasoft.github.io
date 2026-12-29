# Editor\_SetCaretPos

커서 위치를 지정합니다. 이 인라인 함수를 사용하거나 [EE\_SET\_CARET\_POS](../message/ee_set_caret_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_SetCaretPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
```

## 매개 변수

`hwnd`

EmEditor의 보기 또는 프레임의 창 핸들을 지정합니다.

`nLogical`

POS\_VIEW, POS\_LOGICAL\_\*, POS\_CELL\_\* 값 중 하나를 지정합니다. POS\_SCROLL\_\* 값과 조합할 수 있습니다.

| 값 | 의미 |
| --- | --- |
| POS\_VIEW | 표시 좌표 |
| POS\_LOGICAL\_A | 논리 좌표(더블바이트 문자를 2로 계산) |
| POS\_LOGICAL\_W | 논리 좌표(더블바이트 문자를 1로 계산) |
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리 좌표) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시 좌표) |
| POS\_SCROLL\_ALWAYS | POS\_SCROLL\_CENTER 또는 POS\_SCROLL\_TOP과 함께 사용합니다. 새 커서 위치가 이미 보이는 경우에도 스크롤합니다. 버전 26.5.3 이하에서는 POS\_SCROLL\_CENTER를 이 플래그와 함께 지정하면, 빠른 보기 모드를 제외하고 커서 위치가 창의 맨 위로 이동합니다. |
| POS\_SCROLL\_CENTER | 커서 위치가 창의 가운데 근처가 됩니다. |
| POS\_SCROLL\_DONT\_CARE | 커서 위치가 스크롤이 최소가 되는 위치가 됩니다. |
| POS\_SCROLL\_TOP | 커서 위치가 창의 맨 위가 됩니다. |

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

`pptPos`

커서 위치를 지정하는 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 커서를 마지막 줄의 시작 부분으로 이동합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	pt.x = 0;
	pt.y = Editor_GetLines( hwndView, POS_LOGICAL_W ) - 1;
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

버전 4.03 이상에서 지원됩니다. 단, POS\_SCROLL\_DONT\_CARE, POS\_SCROLL\_CENTER, POS\_SCROLL\_TOP 플래그는 버전 6.00 이상에서 지원됩니다. POS\_SCROLL\_ALWAYS는 버전 7.00.4 이상에서 지원됩니다.
