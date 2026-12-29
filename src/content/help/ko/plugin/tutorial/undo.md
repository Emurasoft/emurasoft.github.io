# 실행 취소와 여러 변경 묶기 (튜토리얼)

플러그 인이 텍스트를 여러 번 변경해도 사용자는 실행 취소 한 번으로 텍스트가 원래대로 돌아가기를 기대합니다. 이 페이지에서는 여러 변경을 하나로 묶는 방법과 변경 속도를 높이는 방법을 보여 줍니다. {{win}}

## 변경을 하나로 묶으려면

`EI_COMBINE_HISTORY`는 이 기능을 끌 때까지의 모든 변경을 하나로 묶습니다. `Editor_Redraw`는 텍스트를 다시 그리지 않게 합니다. 함수가 도중에 반환되는 경우에도 마지막에는 둘 다 원래 상태로 되돌려야 합니다. 작은 클래스를 만들어 소멸자에서 되돌리면 됩니다.

다음 예시는 모든 줄에 번호를 붙입니다. 실행 취소를 한 번 하면 모든 번호가 제거됩니다.

```cpp
// 개체가 소멸될 때까지 모든 변경을 실행 취소 한 번으로 묶고 화면을 다시 그리지 않습니다.
class CBatchEdit
{
	HWND m_hwnd;
	BOOL m_bRedraw;

public:
	explicit CBatchEdit( HWND hwndView ) : m_hwnd( hwndView ), m_bRedraw( Editor_GetRedraw( hwndView ) )
	{
		Editor_Redraw( m_hwnd, FALSE );
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, TRUE );
	}
	~CBatchEdit()
	{
		Editor_Info( m_hwnd, EI_COMBINE_HISTORY, FALSE );
		Editor_Redraw( m_hwnd, m_bRedraw );
	}
	CBatchEdit( const CBatchEdit& ) = delete;
	CBatchEdit& operator=( const CBatchEdit& ) = delete;
};

void CMyFrame::OnCommand( HWND hwndView )
{
	CBatchEdit batch( hwndView );
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
		Editor_InsertW( hwndView, std::to_wstring( y + 1 ).c_str() );
		Editor_InsertW( hwndView, L". " );
	}
}
```

루프는 마지막 줄부터 시작합니다. 그러면 텍스트를 변경해도 아직 처리하지 않은 줄의 위치는 바뀌지 않습니다. 이는 줄을 삽입하거나 삭제할 때 중요합니다.

[`Editor_FindReplace`](../macro/editor_findreplace)를 한 번 호출하여 바꾸는 작업은 처음부터 실행 취소 항목 하나이며, 루프보다 훨씬 빠릅니다. 검색으로 표현할 수 있는 변경에는 이 함수를 사용하십시오.

## 실행 취소와 다시 실행

플러그 인은 다른 명령과 같은 방법으로 실행 취소 및 다시 실행 명령을 실행할 수 있습니다.

다음 예시는 단어를 삽입하고, 사용자가 원하면 다시 제거합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Draft ", true );
	if( MessageBoxW( hwndView, L"Remove the inserted text?", L"My Plug-in", MB_YESNO ) == IDYES ){
		Editor_ExecCommand( hwndView, EEID_EDIT_UNDO );
	}
}
```

## 실행 취소가 필요 없는 텍스트

문서에 플러그 인의 출력만 표시하는 경우에는 실행 취소도, 변경 내용을 저장할지 묻는 메시지도 필요 없습니다. 다음 예시는 그런 텍스트를 씁니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const BOOL bModified = Editor_GetModified( hwndView );
	Editor_ExecCommand( hwndView, EEID_EDIT_SELECT_ALL );
	Editor_InsertW( hwndView, L"The log is empty.", true );
	Editor_EmptyUndoBuffer( hwndView );   // 사용자가 이 변경을 실행 취소할 수 없음
	Editor_SetModified( hwndView, bModified );
}
```

`Editor_EmptyUndoBuffer`는 사용자가 이전에 변경한 내용의 기록도 삭제합니다. 사용자의 문서에는 사용하지 마십시오.

## 참조

- [텍스트 읽기 및 변경 (튜토리얼)](text)
- [줄 다루기 (튜토리얼)](lines)
- [Editor\_Redraw](../macro/editor_redraw)
- [Editor\_EmptyUndoBuffer](../macro/editor_emptyundobuffer)
- [플러그 인 속도 높이기 (튜토리얼)](speed)
