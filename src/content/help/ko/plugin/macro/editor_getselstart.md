# Editor\_GetSelStart

선택 영역의 시작 문자 위치를 가져옵니다. 이 인라인 함수를 사용하거나 [EE\_GET\_SEL\_START](../message/ee_get_sel_start) 메시지를 명시적으로 보낼 수 있습니다.

```cpp
void Editor_GetSelStart( HWND hwnd, int nLogical, POINT_PTR* pptPos );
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

모든 위치는 0부터 시작합니다. POS\_CELL\_LOGICAL 및 POS\_CELL\_VIEW에서 `x`는 CSV의 열이고 `y`는 줄입니다.

`pptPos`

선택 영역의 시작 문자 위치를 받을 [POINT\_PTR 구조체](../structure/point_ptr)에 대한 포인터입니다. 아무것도 선택되지 않은 경우 커서 위치가 반환됩니다. 다중 선택이 있으면 첫 번째 선택 영역의 시작과 마지막 선택 영역의 끝이 반환됩니다. 각 선택 영역을 가져오려면 [Editor\_GetMultiSel](editor_getmultisel)을 사용하십시오.

셀 선택 모드에서 선택한 첫 번째 셀과 마지막 셀을 가져오려면 POS\_CELL\_LOGICAL 또는 POS\_CELL\_VIEW를 사용하십시오. 다른 값을 지정하면 커서 위치가 반환됩니다.

## 반환 값

반환 값은 사용되지 않습니다.

## 예시

다음 예시는 선택 영역의 첫 번째 줄과 마지막 줄을 표시합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptStart, ptEnd;
	Editor_GetSelStart( hwndView, POS_LOGICAL_W, &ptStart );
	Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &ptEnd );
	if( ptEnd.x == 0 && ptEnd.y > ptStart.y )  ptEnd.y--;   // 선택 영역이 이전 줄의 개행으로 끝남
	WCHAR sz[80];
	swprintf_s( sz, L"The selection is from line %Id to line %Id.", ptStart.y + 1, ptEnd.y + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

이 코드는 [첫 번째 플러그 인 (튜토리얼)](../tutorial/first_plugin)의 `MyPlugin.cpp`에 있는 같은 이름의 함수를 대체합니다.
