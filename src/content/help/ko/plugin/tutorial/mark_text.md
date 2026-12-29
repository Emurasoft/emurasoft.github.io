# 책갈피와 윤곽 (튜토리얼)

책갈피를 사용하면 플러그 인이 중요한 줄을 사용자에게 알려 줄 수 있습니다. 윤곽을 사용하면 사용자가 텍스트의 세부 내용을 숨길 수 있습니다. {{win}}

## 검색으로 책갈피를 설정하려면

다음 예시는 `TODO` 또는 `FIXME`가 있는 모든 줄에 책갈피를 설정합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_FIND_BOOKMARK | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"TODO|FIXME", NULL, NULL, NULL );

	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines have a bookmark.", (INT_PTR)Editor_Info( hwndView, EI_GET_BOOKMARK_COUNT, 0 ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 원하는 줄에 책갈피를 설정하려면

`EEID_BOOKMARK_SET` 및 `EEID_BOOKMARK_RESET` 명령은 커서가 있는 줄에 적용되므로 먼저 커서를 이동하십시오.

다음 예시는 80자가 넘는 모든 줄에 책갈피를 설정하고, 다른 모든 줄에서는 책갈피를 제거합니다.

```cpp
static void SetBookmark( HWND hwndView, UINT_PTR y, bool bSet )
{
	POINT_PTR pt = { 0, (LONG_PTR)y };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	Editor_ExecCommand( hwndView, bSet ? EEID_BOOKMARK_SET : EEID_BOOKMARK_RESET );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR ptOrg;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, FALSE );
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		SetBookmark( hwndView, y, GetLine( hwndView, y ).length() > 80 );
	}
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &ptOrg );
	Editor_Redraw( hwndView, TRUE );
}
```

`GetLine` 함수는 [줄 다루기 (튜토리얼)](lines)에 있습니다.

## 책갈피를 읽으려면

다음 예시는 책갈피가 있는 모든 줄을 **출력 모음**에 씁니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	INT_PTR y = -1;   // 첫 번째 줄의 앞에서 시작
	while( ( y = Editor_Info( hwndView, EI_GET_NEXT_BOOKMARK, y ) ) >= 0 ){
		str += L"Line " + std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

문서의 책갈피를 모두 제거하려면 `EEID_BOOKMARK_CLEAR` 명령을 실행하십시오.

## 윤곽을 만들려면

줄의 윤곽 수준은 숫자입니다. 수준이 높은 줄은 그 위에서 수준이 더 낮은 가장 가까운 줄에 속합니다. 사용자는 왼쪽에 있는 버튼으로 이 줄들을 축소할 수 있습니다.

다음 예시는 콜론으로 끝나는 줄마다 섹션을 만듭니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 콜론으로 끝나는 줄에서 섹션이 시작됩니다.
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	std::vector<BYTE> aLevels( nLines );
	BYTE nLevel = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		const std::wstring str = GetLine( hwndView, y );
		const bool bSection = !str.empty() && str.back() == L':';
		if( bSection )  nLevel = 1;
		aLevels[y] = bSection ? 0 : nLevel;
	}
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );
	Editor_SetOutlineArray( hwndView, 0, nLines, aLevels.data() );
}
```

텍스트가 변경될 때마다 윤곽을 다시 만들려면 [`EVENT_IDLE`](events)이 발생할 때 이 작업을 하십시오.

## 참조

- [찾기 및 바꾸기 (튜토리얼)](search)
- [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
- [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel)
- [책갈피 범주](../../cmd/bookmarks/index)
