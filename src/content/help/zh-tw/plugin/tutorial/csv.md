# 處理 CSV (教學)

如果文件處於 CSV 模式，外掛程式就可以讀取和寫入儲存格。EmEditor 會找出分隔符號和引號。 {{win}}

## 讀取儲存格

此範例會加總第二欄的數字。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const UINT_PTR nColumns = Editor_GetCell( hwndView, &gci, NULL );   // 如果文件不是 CSV 模式，則為 0
	if( nColumns < 2 ){
		MessageBoxW( hwndView, L"Select a CSV format first.", L"My Plug-in", MB_OK );
		return;
	}

	double dSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){   // 第一行是標題
		WCHAR sz[100] = { 0 };
		gci.yLine = y;
		gci.iColumn = 1;   // 第二欄
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		dSum += _wtof( sz );
	}
	WCHAR szResult[80];
	swprintf_s( szResult, L"Sum: %.15g", dSum );
	MessageBoxW( hwndView, szResult, L"My Plug-in", MB_OK );
}
```

指定欄為 -1 時，[`Editor_GetCell`](../macro/editor_getcell) 會傳回欄數。如果文件不是 CSV 模式，則會傳回 0，因此您可以用這種方式檢查模式。

## 寫入儲存格

以下範例會將目前的日期寫入第二行的第一個儲存格。必要時，EmEditor 會加上引號。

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

## 欄的編號

並非所有函式都以相同的方式計算欄：

| 函式 | 第一欄的編號 |
| --- | --- |
| `Editor_GetCell`, `Editor_SetCell`, `Editor_GetColumn`, `Editor_SetColumn`, `Editor_Sort`, `Editor_ManageDuplicates`, `Editor_SplitColumn`, `Editor_RearrangeColumns`, `Editor_PivotTable` | 0 |
| `Editor_EditColumn`，以及 `Editor_Join` 和 `Editor_Unpivot` 的字串 | 1 |

## 另請參閱

- [Editor\_GetCell](../macro/editor_getcell)
- [Editor\_GetColumn](../macro/editor_getcolumn)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_ConvertCsv](../macro/editor_convertcsv)
- [排序和篩選表格 (教學)](table)
