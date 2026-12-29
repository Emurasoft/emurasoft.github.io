# CSV 다루기 (튜토리얼)

문서가 CSV 모드이면 플러그 인에서 셀을 읽고 쓸 수 있습니다. 구분 기호와 따옴표는 EmEditor가 처리합니다. {{win}}

## 셀을 읽으려면

다음 예시는 두 번째 열의 숫자를 모두 더합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const UINT_PTR nColumns = Editor_GetCell( hwndView, &gci, NULL );   // 문서가 CSV 모드가 아니면 0
	if( nColumns < 2 ){
		MessageBoxW( hwndView, L"Select a CSV format first.", L"My Plug-in", MB_OK );
		return;
	}

	double dSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){   // 첫 번째 줄은 머리글
		WCHAR sz[100] = { 0 };
		gci.yLine = y;
		gci.iColumn = 1;   // 두 번째 열
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		dSum += _wtof( sz );
	}
	WCHAR szResult[80];
	swprintf_s( szResult, L"Sum: %.15g", dSum );
	MessageBoxW( hwndView, szResult, L"My Plug-in", MB_OK );
}
```

열을 -1로 지정하면 [`Editor_GetCell`](../macro/editor_getcell)은 열의 수를 반환합니다. 문서가 CSV 모드가 아니면 0을 반환하므로, 이 방법으로 CSV 모드인지 확인할 수 있습니다.

## 셀에 쓰려면

다음 예시는 두 번째 줄의 첫 번째 셀에 현재 날짜를 씁니다. 필요하면 EmEditor가 따옴표를 추가합니다.

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szDate[80];
	GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, 0, NULL, L"yyyy-MM-dd", szDate, _countof( szDate ), NULL );
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_AUTO_QUOTE;
	gci.yLine = 1;
	gci.iColumn = 0;
	Editor_SetCell( hwndView, &gci, szDate );
}
```

## 열의 번호

모든 함수가 열을 같은 방식으로 세지는 않습니다.

| 함수 | 첫 번째 열 |
| --- | --- |
| `Editor_GetCell`, `Editor_SetCell`, `Editor_GetColumn`, `Editor_SetColumn`, `Editor_Sort`, `Editor_ManageDuplicates`, `Editor_SplitColumn`, `Editor_RearrangeColumns`, `Editor_PivotTable` | 0 |
| `Editor_EditColumn` 및 `Editor_Join`과 `Editor_Unpivot`의 문자열 | 1 |

## 참조

- [Editor\_GetCell](../macro/editor_getcell)
- [Editor\_GetColumn](../macro/editor_getcolumn)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_ConvertCsv](../macro/editor_convertcsv)
- [표 정렬 및 필터링 (튜토리얼)](table)
