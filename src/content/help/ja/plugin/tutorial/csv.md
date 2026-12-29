# CSV を処理する (チュートリアル)

文書が CSV モードの場合、プラグインはセルを取得したり変更したりできます。区切り文字と引用符は EmEditor が処理します。 {{win}}

## セルを取得する

次の例では、2 列目の数値を合計します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const UINT_PTR nColumns = Editor_GetCell( hwndView, &gci, NULL );   // 文書が CSV モードでない場合は 0
	if( nColumns < 2 ){
		MessageBoxW( hwndView, L"Select a CSV format first.", L"My Plug-in", MB_OK );
		return;
	}

	double dSum = 0;
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	for( UINT_PTR y = 1; y < nLines; y++ ){   // 最初の行は見出し
		WCHAR sz[100] = { 0 };
		gci.yLine = y;
		gci.iColumn = 1;   // 2 番目の列
		gci.cch = _countof( sz );
		Editor_GetCell( hwndView, &gci, sz );
		dSum += _wtof( sz );
	}
	WCHAR szResult[80];
	swprintf_s( szResult, L"Sum: %.15g", dSum );
	MessageBoxW( hwndView, szResult, L"My Plug-in", MB_OK );
}
```

列に -1 を指定すると、[`Editor_GetCell`](../macro/editor_getcell) は列の数を返します。文書が CSV モードでない場合は 0 を返すため、この方法でモードを調べることができます。

## セルに書き込む

次の例では、2 行目の最初のセルに今日の日付を書き込みます。必要な場合は、EmEditor が引用符を付けます。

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

## 列の番号

列の数え方は、関数によって異なります。

| 関数 | 最初の列の番号 |
| --- | --- |
| `Editor_GetCell`、`Editor_SetCell`、`Editor_GetColumn`、`Editor_SetColumn`、`Editor_Sort`、`Editor_ManageDuplicates`、`Editor_SplitColumn`、`Editor_RearrangeColumns`、`Editor_PivotTable` | 0 |
| `Editor_EditColumn` と、`Editor_Join` および `Editor_Unpivot` の文字列 | 1 |

## 関連項目

- [Editor\_GetCell](../macro/editor_getcell)
- [Editor\_GetColumn](../macro/editor_getcolumn)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_ConvertCsv](../macro/editor_convertcsv)
- [表を並べ替える、フィルターをかける (チュートリアル)](table)
