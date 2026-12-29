# 表を並べ替える、フィルターをかける (チュートリアル)

[CSV を処理する (チュートリアル)](csv)では、セルを取得したり書き込んだりする方法を説明しています。このページでは、列全体を処理する EmEditor のコマンドを使用します。すべてのセルをループで処理するよりも、はるかに高速です。 {{win}}

このページの例では、CSV モードの文書を使用します。最初の行には、`Name`、`Price`、`Quantity` などのヘディングが必要です。

## 列の名前で並べ替える

関数には列の番号を指定しますが、ユーザーが知っているのは列の名前です。`FindColumn` は、ヘディングからその名前を探します。

```cpp
// このヘディングの列の番号 (最初の列は 0) を返す。見つからない場合は -1 を返す。
static int FindColumn( HWND hwndView, LPCWSTR pszName )
{
	GET_CELL_INFO gci = { 0 };
	gci.flags = CELL_INCLUDE_NONE;
	gci.iColumn = -1;
	const int nColumns = (int)Editor_GetCell( hwndView, &gci, NULL );   // 文書が CSV モードでない場合は 0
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
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );   // 最初の行は移動しない

	COLUMN_INFO ci = { 0 };
	ci.iCol = iColumn;
	ci.nFlags = SORT_NUM;   // 数値の大きい順
	Editor_Sort( hwndView, SORT_STABLE, L"", 1, &ci, NULL );
}
```

- `EI_SET_HEADING_LINES` は、最初の行がヘディングであることを EmEditor に知らせます。これにより、並べ替えやフィルターを実行しても、ヘディングは元の位置に残ります。
- 2 つの列で並べ替えるには、2 つの `COLUMN_INFO` 構造体の配列を使用します。最初の構造体の列が最も優先されます。

## 一部の行だけをコピーする

次の例では、価格が 20 から 100 までの行だけを表示し、それらの行を新しい文書にコピーします。最初の例の `FindColumn` と、[各行を処理する (チュートリアル)](lines)の `GetLine` を使用します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const int iColumn = FindColumn( hwndView, L"Price" );
	if( iColumn < 0 )  return;
	Editor_Info( hwndView, EI_SET_HEADING_LINES, 1 );
	Editor_Filter( hwndView, L"[20,100]", iColumn, FLAG_FIND_NUMBER_RANGE, 0, 0 );

	// 表示されている行を新しい文書にコピーする。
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

- `FLAG_FIND_NUMBER_RANGE` を指定すると、[数値の範囲](../../howto/search/search_number)で検索します。
- フィルターがオンの間、表示座標では、表示されている行だけを数えます。`Editor_ViewToLogical` は、文書内の実際の行を返します。
- `Editor_Filter( hwndView, L"", -1, 0, 0, 0 )` を呼び出すと、フィルターが解除されます。

## 計算結果の列を追加する

次の例では、2 つの列の値を掛け、その結果を表の最後の新しい列に書き込みます。この例でも `FindColumn` を使用します。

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

	std::wstring str = L"Total";   // ヘディングの後に、各行の値を 1 つずつ続ける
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
	cs.iColumn = (int)Editor_GetCell( hwndView, &gci, NULL );   // 最後の列の後ろ
	cs.yLines = nLines;
	cs.pBuf = str.data();
	cs.cchBuf = str.size() + 1;
	cs.pszDelimiter = L"\n";
	cs.flags = CELL_AUTO_QUOTE | SET_COLUMN_INSERT | SET_COLUMN_IGNORE_INCONSISTENT;   // 最後の行が空の場合があるため
	Editor_SetColumn( hwndView, &cs );
}
```

`Editor_SetColumn` は、すべてのセルを一度に書き込みます。「元に戻す」を 1 回実行すると、追加した列が削除されます。

## 表を処理するその他のコマンド

| 目的 | 関数 |
| --- | --- |
| 列の値が重複する行を削除する | [`Editor_ManageDuplicates`](../macro/editor_manageduplicates) |
| グループごとに値を合計する、または数える | [`Editor_PivotTable`](../macro/editor_pivottable) |
| 共通の列を使用して 2 つの文書を結合する | [`Editor_Join`](../macro/editor_join) |
| 1 つの列を複数の列に分割する | [`Editor_SplitColumn`](../macro/editor_splitcolumn) |
| 列を削除または移動する | [`Editor_EditColumn`](../macro/editor_editcolumn) |

## 関連項目

- [CSV を処理する (チュートリアル)](csv)
- [大きなファイルを処理する (チュートリアル)](large_files)
- [Editor\_Sort](../macro/editor_sort)
- [Editor\_Filter](../macro/editor_filter)
- [Editor\_SetColumn](../macro/editor_setcolumn)
