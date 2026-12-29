# 处理 CSV (教程)

如果文档处于 CSV 模式，插件就可以读取和写入单元格。EmEditor 会识别分隔符和引号。 {{win}}

## 读取单元格

此示例计算第二列中数字的总和。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const UINT_PTR nColumns = Editor_GetCell( hwndView, &gci, NULL );   // 如果文档不处于 CSV 模式，则为 0
	if( nColumns < 2 ){
		MessageBoxW( hwndView, L"Select a CSV format first.", L"My Plug-in", MB_OK );
		return;
	}

	double dSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){   // 第一行是标题
		WCHAR sz[100] = { 0 };
		gci.yLine = y;
		gci.iColumn = 1;   // 第二列
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		dSum += _wtof( sz );
	}
	WCHAR szResult[80];
	swprintf_s( szResult, L"Sum: %.15g", dSum );
	MessageBoxW( hwndView, szResult, L"My Plug-in", MB_OK );
}
```

如果将列指定为 -1，[`Editor_GetCell`](../macro/editor_getcell) 会返回列数。如果文档不处于 CSV 模式，则返回 0，因此可以用这种方法检查模式。

## 写入单元格

下面的示例将当前日期写入第二行的第一个单元格。如有必要，EmEditor 会添加引号。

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

## 列的编号

并非所有函数都以相同的方式对列进行编号：

| 函数 | 第一列的编号 |
| --- | --- |
| `Editor_GetCell`、`Editor_SetCell`、`Editor_GetColumn`、`Editor_SetColumn`、`Editor_Sort`、`Editor_ManageDuplicates`、`Editor_SplitColumn`、`Editor_RearrangeColumns`、`Editor_PivotTable` | 0 |
| `Editor_EditColumn`，以及 `Editor_Join` 和 `Editor_Unpivot` 的字符串 | 1 |

## 另请参阅

- [Editor\_GetCell](../macro/editor_getcell)
- [Editor\_GetColumn](../macro/editor_getcolumn)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_ConvertCsv](../macro/editor_convertcsv)
- [对表格进行排序和筛选 (教程)](table)
