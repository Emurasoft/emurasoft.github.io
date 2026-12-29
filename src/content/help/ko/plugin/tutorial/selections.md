# 선택 영역 다루기 (튜토리얼)

사용자는 텍스트의 한 부분이나 여러 부분을 선택할 수도 있고, 세로로 선택할 수도 있습니다. 이 페이지에서는 플러그 인에서 이러한 선택 영역을 모두 다루는 방법을 보여 줍니다. {{win}}

## 무엇이 선택되어 있는지 확인하려면

[`Editor_GetSelTypeEx`](../macro/editor_getseltypeex)는 선택 영역의 유형을 반환합니다.

| 선택 영역 | 검사할 값 | `Editor_GetSelTextW`가 반환하는 텍스트 |
| --- | --- | --- |
| 문자 또는 줄 | `SEL_TYPE_CHAR`, `SEL_TYPE_LINE` | 선택한 텍스트 |
| 세로 선택 | `SEL_TYPE_BOX` | 세로 선택 영역의 각 줄이 한 줄씩 |
| 다중 선택 | `SEL_TYPE_MULTI` | 각 선택 영역의 텍스트. **다중 선택을 복사할 때 항상 개행 문자 삽입** 확인란이 선택되어 있으면(기본값) 각 텍스트의 뒤에 개행이 하나씩 붙습니다. |

처음 세 가지 유형은 `( nType & SEL_TYPE_MASK )`와 비교하십시오. `SEL_TYPE_MULTI`는 플래그이므로 `&`로 검사하십시오.

## 각 선택 영역을 바꾸려면

[`Editor_InsertW`](../macro/editor_insertw)는 모든 선택 영역을 한꺼번에 변경합니다.

- 개행이 없는 문자열을 지정하면 모든 선택 영역이 각각 그 문자열로 바뀝니다.
- 문자열의 줄 수가 선택 영역의 수와 같으면 각 선택 영역이 문자열의 한 줄씩으로 바뀝니다. 세로 선택이면 선택 영역의 각 줄이 문자열의 한 줄씩으로 바뀝니다.

다음 예시는 처음 세 줄에서 세로로 선택한 다음, 그 선택 영역을 바꿉니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 처음 세 줄에서 열 2~4를 선택합니다(첫 번째 열은 0).
	POINT_PTR pt = { 2, 0 };
	Editor_SetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_BOX | SEL_TYPE_KEYBOARD );
	pt = { 5, 2 };
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );

	Editor_InsertW( hwndView, L"X\nY\nZ", true );   // 세로 선택 영역의 각 줄에 문자열을 한 줄씩 삽입
}
```

세로 선택 영역은 화면에서 직사각형이므로 이 예시에서는 표시 좌표(`POS_VIEW`)를 사용합니다.

## 직접 만든 함수로 각 선택 영역을 변경하려면

선택 영역을 각각 다르게 변경하려면 먼저 위치를 읽으십시오. 다음 예시는 각 선택 영역에 번호를 붙이고 대괄호로 묶습니다.

```cpp
// 선택 영역 하나의 시작과 끝
struct CSel { POINT_PTR ptStart, ptEnd; };

// 모든 선택 영역의 위치를 처음부터 순서대로 반환합니다. 아무것도 선택되지 않았거나 세로 선택이면 벡터는 비어 있습니다.
static std::vector<CSel> GetSelections( HWND hwndView )
{
	std::vector<CSel> aSel;
	const int nType = Editor_GetSelTypeEx( hwndView, FALSE );
	if( nType & SEL_TYPE_MULTI ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		for( UINT_PTR i = 0; i < nCount; i++ ){
			SEL_INFO si = { 0 };
			si.cbSize = sizeof( si );
			if( Editor_GetMultiSel( hwndView, i, &si ) )  aSel.push_back( { si.ptStart, si.ptEnd } );
		}
	}
	else if( ( nType & SEL_TYPE_MASK ) == SEL_TYPE_CHAR || ( nType & SEL_TYPE_MASK ) == SEL_TYPE_LINE ){
		CSel sel;
		Editor_GetSelStart( hwndView, POS_LOGICAL_W, &sel.ptStart );
		Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &sel.ptEnd );
		aSel.push_back( sel );
	}
	return aSel;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::vector<CSel> aSel = GetSelections( hwndView );
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );
	for( size_t i = aSel.size(); i-- > 0; ){   // 마지막 선택 영역부터 거꾸로
		POINT_PTR pt = aSel[i].ptStart;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		pt = aSel[i].ptEnd;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );

		const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
		std::vector<WCHAR> buf( nSize + 1 );
		Editor_GetSelTextW( hwndView, nSize, buf.data() );
		const std::wstring str = L"[" + std::to_wstring( i + 1 ) + L":" + buf.data() + L"]";
		Editor_InsertW( hwndView, str.c_str(), true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
}
```

- 루프는 마지막 선택 영역부터 시작합니다. 그러면 텍스트를 변경해도 아직 변경하지 않은 선택 영역의 위치는 바뀌지 않습니다.
- [`SEL_INFO`](../structure/sel_info)의 필드는 논리 좌표(`POS_LOGICAL_W`)입니다.
- `EI_COMBINE_HISTORY`는 여러 변경을 하나로 묶습니다. 실행 취소를 한 번 하면 텍스트가 원래대로 돌아갑니다.
- `GetSelections`는 세로 선택을 무시합니다. 세로로 선택한 텍스트는 `Editor_GetSelTextW`로 읽고, 각 줄을 변경한 다음, `Editor_InsertW`로 쓰십시오.

## 일치하는 항목을 모두 선택하려면

`FLAG_FIND_SELECT_ALL`은 검색에서 찾은 항목을 모두 선택합니다. 다음 예시는 문서의 모든 숫자를 선택합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	if( Editor_FindW( hwndView, FLAG_FIND_SELECT_ALL | FLAG_FIND_REG_EXP, L"\\d+" ) ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu numbers are selected.", nCount );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

## 참조

- [텍스트의 위치 (튜토리얼)](positions)
- [실행 취소와 여러 변경 묶기 (튜토리얼)](undo)
- [Editor\_GetMultiSel](../macro/editor_getmultisel)
- [Editor\_SetMultiSel](../macro/editor_setmultisel)
- [Editor\_SetSelTypeEx](../macro/editor_setseltypeex)
