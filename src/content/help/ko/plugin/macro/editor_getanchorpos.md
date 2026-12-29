# Editor\_GetAnchorPos

선택 영역의 시작점을 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_ANCHOR\_POS](../message/ee_get_anchor_pos) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_GetAnchorPos( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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
| POS\_CELL\_LOGICAL | CSV 셀 단위(논리) |
| POS\_CELL\_VIEW | CSV 셀 단위(표시) |

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

`pptPos`

선택 영역의 시작점을 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 아무것도 선택되지 않은 경우 커서 위치가 반환됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 커서를 선택을 시작한 위치로 이동하고 선택을 취소합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetAnchorPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.

## 버전

EmEditor Professional 버전 4.03 이상에서 지원됩니다.
