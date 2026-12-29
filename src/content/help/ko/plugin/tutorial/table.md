# 표 정렬 및 필터링 (튜토리얼)

[CSV 다루기 (튜토리얼)](csv)에서는 셀을 읽고 쓰는 방법을 보여 줍니다. 이 페이지에서는 EmEditor의 명령으로 열 전체를 처리합니다. 모든 셀을 루프로 처리하는 것보다 훨씬 빠릅니다. {{win}}

예시를 실행하려면 첫 번째 줄에 `Name`, `Price`, `Quantity`와 같은 머리글이 있는 CSV 모드의 문서가 필요합니다.

## 열의 이름으로 정렬하려면

함수에는 열의 번호가 필요하지만, 사용자가 아는 것은 열의 이름입니다. `FindColumn`은 머리글에서 이름을 찾습니다.

```cpp
// 이 머리글이 있는 열의 번호(첫 번째 열은 0)를 반환합니다. 없으면 -1을 반환합니다.
static int FindColumn( HWND hwndView, LPCWSTR pszName )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const int nColumns = (int)Editor_GetCell( hwndView, &gci, NULL );   // 문서가 CSV 모드가 아니면 0
	for( int i = 0; i < nColumns; i++ ){
		WCHAR sz[260] = { 0 };
		gci.iColumn = i;
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		if( _wcsicmp( sz, pszName ) == 0 )  return i;
	}
	return -1;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );   // 첫 번째 줄은 이동하지 않음

	COLUMN_INFO ci = { 0 };
	ci.iCol = iColumn;
	ci.nFlags = SORT_NUM;   // 큰 숫자부터 작은 숫자 순서로
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

- `EI_SET_HEADING_LINES`는 첫 번째 줄이 머리글이라는 것을 EmEditor에 알려 줍니다. 그러면 정렬하거나 필터를 적용해도 첫 번째 줄은 그 자리에 남습니다.
- 두 개의 열로 정렬하려면 `COLUMN_INFO` 구조체 두 개로 된 배열을 사용하십시오. 첫 번째 구조체의 열이 우선합니다.

## 일부 줄만 복사하려면

다음 예시는 가격이 20에서 100까지인 줄만 표시하고, 그 줄을 새 문서에 복사합니다. 첫 번째 예시의 `FindColumn`과 [줄 다루기 (튜토리얼)](lines)의 `GetLine`을 사용합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );
	Editor_Filter( hwndView, L"[20,100]", iColumn, FLAG_FIND_NUMBER_RANGE, 0, 0 );

	// 표시된 줄을 새 문서에 복사합니다.
	std::wstring str;
	const UINT_PTR nCount = Editor_GetLines( hwndView, POS_VIEW );
	for( UINT_PTR y = 0; y < nCount; y++ ){
		POINT_PTR ptView = { 0, (LONG_PTR)y }, pt;
		Editor_ViewToLogical( hwndView, &ptView, &pt );
		str += GetLine( hwndView, pt.y ) + L"\n";
	}
	Editor_ExecCommand( hwndView, EEID_FILE_NEW );
	Editor_InsertStringW( m_hWnd, str.c_str(), true );
}
```

- `FLAG_FIND_NUMBER_RANGE`는 [범위 안의 숫자](../../howto/search/search_number)를 검색합니다.
- 필터가 적용되어 있는 동안 표시 좌표는 표시된 줄만 셉니다. `Editor_ViewToLogical`은 실제 줄을 반환합니다.
- `Editor_Filter( hwndView, L"", -1, 0, 0, 0 )`은 필터를 해제합니다.

## 계산 결과를 새 열로 추가하려면

다음 예시는 두 열을 곱하고, 그 결과를 표의 끝에 있는 새 열에 씁니다. 이 예시에서도 `FindColumn`을 사용합니다.

```cpp
static std::wstring GetCellText( HWND hwndView, UINT_PTR y, int iColumn )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.yLine = y;
	gci.iColumn = iColumn;
	WCHAR sz[260] = { 0 };
	gci.cch = _countof( sz );
	Editor_GetCell( hwndView, &gci, sz );
	return sz;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const int iPrice = FindColumn( hwndView, L"Price" ), iQuantity = FindColumn( hwndView, L"Quantity" );
	if( iPrice < 0 || iQuantity < 0 )  return;

	std::wstring str = L"Total";   // 머리글, 그다음은 줄마다 값 하나
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){
		WCHAR sz[40];
		swprintf_s( sz, L"\n%g", _wtof( GetCellText( hwndView, y, iPrice ).c_str() ) * _wtof( GetCellText( hwndView, y, iQuantity ).c_str() ) );
		str += sz;
	}
	GET_CELL_INFO gci = { 0 };
	gci.iColumn = -1;
	COLUMN_STRUCT cs = { 0 };
	cs.cbSize = sizeof( cs );
	cs.iColumn = (int)Editor_GetCell( hwndView, &gci, NULL );   // 마지막 열의 뒤
	cs.yLines = nLines;
	cs.pBuf = str.data();
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 마지막 줄이 비어 있을 수 있음
	Editor_SetColumn( hwndView, &cs );
}
```

`Editor_SetColumn`은 모든 셀을 한 번에 쓰므로, 실행 취소를 한 번 하면 열이 제거됩니다.

## 표에 사용할 수 있는 다른 명령

| 작업 | 함수 |
| --- | --- |
| 한 열의 값이 같은 줄 삭제 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 그룹별로 값의 합계 또는 개수 계산 | [`Editor_PivotTable`](../macro/editor_pivottable) |
| 공통 열을 기준으로 두 문서 결합 | [`Editor_Join`](../macro/editor_join) |
| 한 열을 여러 열로 분리 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 열 삭제 또는 이동 | [`Editor_EditColumn`](../macro/editor_editcolumn) |

## 참조

- [CSV 다루기 (튜토리얼)](csv)
- [큰 파일 다루기 (튜토리얼)](large_files)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_Filter](../macro/editor_filter)
- [Editor\_SetColumn](../macro/editor_setcolumn)
