# 排序和篩選表格 (教學)

[處理 CSV (教學)](csv)說明如何讀取和寫入儲存格。本頁使用 EmEditor 的命令處理整欄。這些命令比逐一處理所有儲存格的迴圈快得多。 {{win}}

這些範例需要使用 CSV 模式的文件，而且第一行必須包含 `Name`、`Price` 和 `Quantity` 等標題。

## 依欄的名稱排序

函式需要欄的編號，但使用者知道的是欄的名稱。`FindColumn` 會在標題中尋找該名稱。

```cpp
// 傳回具有此標題的欄的編號 (第一欄是 0)，如果找不到，則傳回 -1。
static int FindColumn( HWND hwndView, LPCWSTR pszName )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const int nColumns = (int)Editor_GetCell( hwndView, &gci, NULL );   // 如果文件不是 CSV 模式，則為 0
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
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );   // 第一行不會移動

	COLUMN_INFO ci = { 0 };
	ci.iCol = iColumn;
	ci.nFlags = SORT_NUM;   // 從最大的數字到最小的數字
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

- `EI_SET_HEADING_LINES` 會告訴 EmEditor 第一行是標題。這樣一來，排序和篩選時，標題會保留在原來的位置。
- 若要依兩欄排序，請使用包含兩個 `COLUMN_INFO` 結構的陣列。第一個結構的優先順序最高。

## 只複製部分的行

以下範例只會顯示價格從 20 到 100 的行，並將這些行複製到新文件。此範例使用第一個範例的 `FindColumn`，以及[處理行 (教學)](lines)的 `GetLine`。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );
	Editor_Filter( hwndView, L"[20,100]", iColumn, FLAG_FIND_NUMBER_RANGE, 0, 0 );

	// 將顯示的行複製到新文件。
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

- `FLAG_FIND_NUMBER_RANGE` 會搜尋[數字範圍](../../howto/search/search_number)。
- 篩選期間，顯示座標只會計算顯示的行。`Editor_ViewToLogical` 會傳回實際的行。
- `Editor_Filter( hwndView, L"", -1, 0, 0, 0 )` 會取消篩選。

## 新增包含計算結果的欄

以下範例會將兩欄相乘，並將結果寫入表格結尾的新欄。此範例也使用 `FindColumn`。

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

	std::wstring str = L"Total";   // 先是標題，然後每行一個值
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
	cs.iColumn = (int)Editor_GetCell( hwndView, &gci, NULL );   // 最後一欄之後
	cs.yLines = nLines;
	cs.pBuf = str.data();
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最後一行可能是空的
	Editor_SetColumn( hwndView, &cs );
}
```

`Editor_SetColumn` 會一次寫入所有儲存格，因此只要復原一次，就會移除該欄。

## 其他用於表格的命令

| 工作 | 函式 |
| --- | --- |
| 刪除某一欄的值相同的行 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 依群組計算值的總和或數目 | [`Editor_PivotTable`](../macro/editor_pivottable) |
| 依共同的欄合併兩個文件 | [`Editor_Join`](../macro/editor_join) |
| 將一欄分割為多欄 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 刪除或移動欄 | [`Editor_EditColumn`](../macro/editor_editcolumn) |

## 另請參閱

- [處理 CSV (教學)](csv)
- [大型檔案 (教學)](large_files)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_Filter](../macro/editor_filter)
- [Editor\_SetColumn](../macro/editor_setcolumn)
