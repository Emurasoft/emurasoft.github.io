# ブックマークとアウトラインを設定する (チュートリアル)

ブックマークを使用すると、重要な行をユーザーに示すことができます。アウトラインを使用すると、ユーザーは文書の細かい部分を隠すことができます。 {{win}}

## 検索してブックマークを設定する

次の例では、`TODO` または `FIXME` を含むすべての行にブックマークを設定します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_FindReplace( hwndView, FLAG_FIND_BOOKMARK | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"TODO|FIXME", NULL, NULL, NULL );

	WCHAR sz[80];
	swprintf_s( sz, L"%Id lines have a bookmark.", (INT_PTR)Editor_Info( hwndView, EI_GET_BOOKMARK_COUNT, 0 ) );
	Editor_SetStatusW( hwndView, sz );
}
```

## 指定した行にブックマークを設定する

`EEID_BOOKMARK_SET` コマンドと `EEID_BOOKMARK_RESET` コマンドは、カーソルのある行に対して実行されます。そのため、先にカーソルを移動してください。

次の例では、80 文字を超えるすべての行にブックマークを設定し、その他の行のブックマークを解除します。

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

`GetLine` 関数については、[各行を処理する (チュートリアル)](lines)を参照してください。

## ブックマークを取得する

次の例では、ブックマークのあるすべての行を \[アウトプット\] バーに書き込みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring str;
	INT_PTR y = -1;   // 最初の行の前から開始する
	while( ( y = Editor_Info( hwndView, EI_GET_NEXT_BOOKMARK, y ) ) >= 0 ){
		str += L"Line " + std::to_wstring( y + 1 ) + L": " + GetLine( hwndView, y ) + L"\r\n";
	}
	Editor_OutputString( hwndView, str.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

文書のすべてのブックマークを解除するには、`EEID_BOOKMARK_CLEAR` コマンドを実行します。

## アウトラインを作成する

行のアウトラインのレベルは、数値で表します。レベルの高い行は、その前にあるレベルの低い行の下に属します。ユーザーは、左側のボタンでこれらの行を折りたたむことができます。

次の例では、コロンで終わる各行をセクションの見出しにします。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	// コロンで終わる行からセクションが始まる。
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

変更のたびにアウトラインを作成し直すには、[`EVENT_IDLE`](events) が発生した時にこの処理を行います。

## 関連項目

- [検索、置換する (チュートリアル)](search)
- [Editor\_SetOutlineArray](../macro/editor_setoutlinearray)
- [Editor\_SetOutlineLevel](../macro/editor_setoutlinelevel)
- [\[ブックマーク\] カテゴリ](../../cmd/bookmarks/index)
