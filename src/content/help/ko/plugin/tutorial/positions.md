# 텍스트의 위치 (튜토리얼)

위치는 `POINT_PTR`로 나타내며, `x`는 열이고 `y`는 줄입니다. 둘 다 0부터 시작합니다. [매크로](../../macro/index)에서는 1부터 시작합니다. {{win}}

## 좌표의 종류

| 좌표 | 상수 | 의미 |
| --- | --- | --- |
| 논리 | `POS_LOGICAL_W` | 문서의 줄과 문자입니다. 줄 바꿈의 영향을 받지 않습니다. 텍스트 자체를 다룰 때는 이 좌표를 사용하십시오. |
| 표시 | `POS_VIEW` | 화면의 줄과 열입니다. 줄 바꿈된 줄의 각 부분이 한 줄이고, 탭은 여러 열을 차지합니다. |
| 장치 | | 창의 픽셀입니다. |

좌표의 종류를 변환하려면 [`Editor_LogicalToView`](../macro/editor_logicaltoview), [`Editor_ViewToLogical`](../macro/editor_viewtological), [`Editor_ViewToDev`](../macro/editor_viewtodev), [`Editor_DevToView`](../macro/editor_devtoview) 함수를 사용합니다. [`Editor_LogicalToSerial`](../macro/editor_logicaltoserial)은 문서의 시작 부분부터의 문자 수를 반환합니다.

`x`는 UTF-16 단위로 셉니다. 이모지와 일부 드문 문자는 두 단위이므로 그 사이에 커서를 놓지 마십시오.

## 커서 위치를 읽으려면

다음 예시는 커서의 위치를 표시합니다. 플러그 인의 위치는 0부터 시작하므로 예시에서는 1을 더합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	WCHAR sz[80];
	swprintf_s( sz, L"Line %Id, Column %Id", pt.y + 1, pt.x + 1 );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

## 커서를 이동하려면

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

## 선택 영역을 읽으려면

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

## 큰 파일

큰 파일에서는 줄과 열이 20억을 넘을 수 있습니다. 줄과 위치에는 `int`가 아니라 `INT_PTR`, `UINT_PTR`, `POINT_PTR` 형식을 사용하십시오.

## 참조

- [줄 다루기 (튜토리얼)](lines)
- [Editor\_GetCaretPos](../macro/editor_getcaretpos)
- [POINT\_PTR](../structure/point_ptr)
- [선택 영역 다루기 (튜토리얼)](selections)
- [플러그 인 참조의 용어](../terms)
