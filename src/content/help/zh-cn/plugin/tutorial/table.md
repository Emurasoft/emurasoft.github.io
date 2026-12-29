# 对表格进行排序和筛选 (教程)

[处理 CSV (教程)](csv)介绍如何读取和写入单元格。本页使用 EmEditor 的命令来处理整列。这些命令比循环处理所有单元格快得多。 {{win}}

这些示例需要一个处于 CSV 模式的文档，并且第一行包含 `Name`、`Price` 和 `Quantity` 等标题。

## 按列的名称排序

这些函数需要列的编号，但用户知道的是列的名称。`FindColumn` 会在标题中查找该名称。

```cpp
// 返回具有此标题的列的编号（第一列为 0），如果没有则返回 -1。
static int FindColumn( HWND hwndView, LPCWSTR pszName )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const int nColumns = (int)Editor_GetCell( hwndView, &gci, NULL );   // 如果文档不处于 CSV 模式，则为 0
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
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );   // 第一行不会移动

	COLUMN_INFO ci = { 0 };
	ci.iCol = iColumn;
	ci.nFlags = SORT_NUM;   // 从最大的数字到最小的数字
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

- `EI_SET_HEADING_LINES` 告诉 EmEditor 第一行是标题。这样，排序和筛选时第一行会保持在原来的位置。
- 要按两列排序，请使用包含两个 `COLUMN_INFO` 结构的数组。第一个结构的优先级最高。

## 只复制部分行

此示例只显示价格在 20 到 100 之间的行，并将它们复制到新文档。它使用第一个示例中的 `FindColumn` 和[处理行 (教程)](lines)中的 `GetLine`。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );
	Editor_Filter( hwndView, L"[20,100]", iColumn, FLAG_FIND_NUMBER_RANGE, 0, 0 );

	// 将显示的行复制到新文档。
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

- `FLAG_FIND_NUMBER_RANGE` 搜索[数字范围](../../howto/search/search_number)。
- 筛选期间，显示坐标只计算显示的行。`Editor_ViewToLogical` 返回实际的行。
- `Editor_Filter( hwndView, L"", -1, 0, 0, 0 )` 会取消筛选。

## 添加包含计算结果的列

此示例将两列相乘，并将结果写入表格末尾的新列。它同样使用 `FindColumn`。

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

	std::wstring str = L"Total";   // 先是标题，然后每行一个值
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
	cs.iColumn = (int)Editor_GetCell( hwndView, &gci, NULL );   // 最后一列之后
	cs.yLines = nLines;
	cs.pBuf = str.data();
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最后一行可能为空
	Editor_SetColumn( hwndView, &cs );
}
```

`Editor_SetColumn` 会一次写入所有单元格，因此只需撤消一次，即可删除该列。

## 用于表格的其他命令

| 任务 | 函数 |
| --- | --- |
| 删除在某一列中具有相同值的行 | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| 按组对值求和或计数 | [`Editor_PivotTable`](../macro/editor_pivottable) |
| 按共同的列合并两个文档 | [`Editor_Join`](../macro/editor_join) |
| 将一列拆分为多列 | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 删除或移动列 | [`Editor_EditColumn`](../macro/editor_editcolumn) |

## 另请参阅

- [处理 CSV (教程)](csv)
- [处理大文件 (教程)](large_files)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_Filter](../macro/editor_filter)
- [Editor\_SetColumn](../macro/editor_setcolumn)
