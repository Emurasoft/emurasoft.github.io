# 選択範囲を処理する (チュートリアル)

ユーザーは、文字列の一部だけでなく、複数の部分や箱型の範囲も選択できます。このページでは、プラグインでこれらすべての選択範囲を処理する方法を説明します。 {{win}}

## 選択の種類を調べる

[`Editor_GetSelTypeEx`](../macro/editor_getseltypeex) は、選択の種類を返します。

| 選択の種類 | 判定に使用する値 | `Editor_GetSelTextW` で取得する文字列 |
| --- | --- | --- |
| 文字または行 | `SEL_TYPE_CHAR`、`SEL_TYPE_LINE` | 選択した文字列 |
| 箱型選択 | `SEL_TYPE_BOX` | 箱型の範囲の各行を、1 行ずつ並べた文字列 |
| 複数選択 | `SEL_TYPE_MULTI` | それぞれの選択範囲の文字列。\[複数選択をコピーする時、常に改行コードを挿入する\] チェック ボックスがチェックされている場合 (既定) は、どの文字列の後にも改行が付く |

最初の 3 つの値は、`( nType & SEL_TYPE_MASK )` と比較します。`SEL_TYPE_MULTI` はフラグなので、`&` を使用して調べます。

## 各選択範囲を置き換える

[`Editor_InsertW`](../macro/editor_insertw) は、すべての選択範囲を一度に変更します。

- 改行を含まない文字列を指定すると、それぞれの選択範囲がその文字列に置き換えられます。
- 文字列の行数が選択範囲の数と同じ場合は、それぞれの選択範囲に 1 行ずつ挿入されます。箱型選択では、箱型の範囲の各行に 1 行ずつ挿入されます。

次の例では、最初の 3 行で箱型の範囲を選択し、その内容を置き換えます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// 最初の 3 行の 2 桁目から 4 桁目までを選択する (最初の桁は 0)。
	POINT_PTR pt = { 2, 0 };
	Editor_SetCaretPos( hwndView, POS_VIEW, &pt );
	Editor_SetSelTypeEx( hwndView, TRUE, SEL_TYPE_BOX | SEL_TYPE_KEYBOARD );
	pt = { 5, 2 };
	Editor_SetCaretPosEx( hwndView, POS_VIEW, &pt, TRUE );

	Editor_InsertW( hwndView, L"X\nY\nZ", true );   // 箱型の範囲の各行に、文字列を 1 行ずつ挿入する
}
```

箱型の範囲は画面上の長方形なので、この例では表示座標 (`POS_VIEW`) を使用しています。

## 各選択範囲を独自の関数で変更する

それぞれの選択範囲に異なる変更を行う場合は、先に位置を取得します。次の例では、それぞれの選択範囲を角括弧で囲み、番号を付けます。

```cpp
// 1 つの選択範囲の開始位置と終了位置
struct CSel { POINT_PTR ptStart, ptEnd; };

// すべての選択範囲の位置を、最初から順に返す。何も選択されていない場合と箱型選択の場合は、空の vector を返す。
static std::vector<CSel> GetSelections( HWND hwndView )
{
	std::vector<CSel> aSel;
	const int nType = Editor_GetSelTypeEx( hwndView, FALSE );
	if( nType & SEL_TYPE_MULTI ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		for( UINT_PTR i = 0; i < nCount; i++ ){
			SEL_INFO si = { 0 };
			si.cbSize = sizeof( si );
			if( Editor_GetMultiSel( hwndView, i, &si ) )  aSel.push_back( { si.ptStart, si.ptEnd } );
		}
	}
	else if( ( nType & SEL_TYPE_MASK ) == SEL_TYPE_CHAR || ( nType & SEL_TYPE_MASK ) == SEL_TYPE_LINE ){
		CSel sel;
		Editor_GetSelStart( hwndView, POS_LOGICAL_W, &sel.ptStart );
		Editor_GetSelEnd( hwndView, POS_LOGICAL_W, &sel.ptEnd );
		aSel.push_back( sel );
	}
	return aSel;
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const std::vector<CSel> aSel = GetSelections( hwndView );
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );
	for( size_t i = aSel.size(); i-- > 0; ){   // 最後の選択範囲から順に処理する
		POINT_PTR pt = aSel[i].ptStart;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		pt = aSel[i].ptEnd;
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, TRUE );

		const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
		std::vector<WCHAR> buf( nSize + 1 );
		Editor_GetSelTextW( hwndView, nSize, buf.data() );
		const std::wstring str = L"[" + std::to_wstring( i + 1 ) + L":" + buf.data() + L"]";
		Editor_InsertW( hwndView, str.c_str(), true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
}
```

- ループは、最後の選択範囲から始めます。こうすると、変更を行っても、まだ処理していない選択範囲の位置は変わりません。
- [`SEL_INFO`](../structure/sel_info) のフィールドは、論理座標 (`POS_LOGICAL_W`) です。
- `EI_COMBINE_HISTORY` は、変更を 1 つにまとめます。「元に戻す」を 1 回実行すると、元の文字列に戻ります。
- `GetSelections` は、箱型選択を無視します。箱型選択の場合は、`Editor_GetSelTextW` で文字列を取得し、各行を変更してから、`Editor_InsertW` で書き込んでください。

## 一致する文字列をすべて選択する

`FLAG_FIND_SELECT_ALL` を指定すると、検索で見つかった文字列がすべて選択されます。次の例では、文書内のすべての数値を選択します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt = { 0, 0 };
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	if( Editor_FindW( hwndView, FLAG_FIND_SELECT_ALL | FLAG_FIND_REG_EXP, L"\\d+" ) ){
		const UINT_PTR nCount = Editor_GetMultiSel( hwndView, (UINT_PTR)-1, NULL );
		WCHAR sz[80];
		swprintf_s( sz, L"%Iu numbers are selected.", nCount );
		Editor_SetStatusW( hwndView, sz );
	}
}
```

## 関連項目

- [文書内の位置を指定する (チュートリアル)](positions)
- [多数の変更をまとめる、元に戻す (チュートリアル)](undo)
- [Editor\_GetMultiSel](../macro/editor_getmultisel)
- [Editor\_SetMultiSel](../macro/editor_setmultisel)
- [Editor\_SetSelTypeEx](../macro/editor_setseltypeex)
