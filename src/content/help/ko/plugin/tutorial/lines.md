# 줄 다루기 (튜토리얼)

문서는 줄로 이루어져 있으며, 첫 번째 줄의 번호는 0입니다. {{win}}

## 모든 줄을 읽으려면

다음 예시는 빈 줄의 수를 셉니다. `GetLine` 함수는 많은 플러그 인에서 유용합니다.

```cpp
static std::wstring GetLine( HWND hwndView, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // null 문자를 포함한 크기
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	return std::wstring( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT_PTR nEmpty = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( GetLine( hwndView, y ).empty() )  nEmpty++;
	}
	WCHAR sz[100];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`FLAG_LOGICAL`은 긴 줄이 창에서 줄 바꿈되어 있어도 한 줄로 센다는 뜻입니다. [텍스트의 위치 (튜토리얼)](positions)을 참조하십시오.

## 모든 줄을 변경하려면

다음 예시는 각 줄의 시작 부분에 "> "를 삽입합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );   // 변경하는 동안 다시 그리지 않음
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );   // 모든 변경을 한 번에 실행 취소
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		Editor_InsertW( hwndView, L"> ", true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
	Editor_Redraw( hwndView, TRUE );
}
```

- 루프는 마지막 줄에서 첫 번째 줄로 진행합니다. 그러면 줄을 삽입하거나 삭제해도 아직 처리하지 않은 줄의 위치는 바뀌지 않습니다.
- [`Editor_Redraw`](../macro/editor_redraw)는 창을 다시 그리지 않게 합니다. 이렇게 하면 플러그 인이 훨씬 빨라집니다.
- `EI_COMBINE_HISTORY`는 변경을 하나로 묶으므로 사용자는 **실행 취소**를 한 번만 하면 됩니다. 마지막에 반드시 FALSE로 설정하십시오.

줄이 많은 문서에서는 줄마다 한 번씩 삽입하면 느립니다. 이런 경우에는 새 텍스트를 문자열로 만들어 한 번에 삽입하거나 정규식을 사용하십시오. 다음 한 줄은 위의 예시와 같은 일을 하지만, 마지막 개행 뒤의 빈 줄은 변경하지 않습니다.

```cpp
Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
```

## 참조

- [Editor\_GetLineW](../macro/editor_getlinew)
- [Editor\_GetLines](../macro/editor_getlines)
- [Editor\_Info](../macro/editor_info)
- [큰 파일 다루기 (튜토리얼)](large_files)
- [유용한 도우미 함수 (튜토리얼)](helpers)
