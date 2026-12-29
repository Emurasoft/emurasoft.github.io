# 各行を処理する (チュートリアル)

文書は複数の行で構成されます。最初の行の番号は 0 です。 {{win}}

## すべての行を取得する

次の例では、空の行を数えます。`GetLine` 関数は、多くのプラグインで役に立ちます。

```cpp
static std::wstring GetLine( HWND hwndView, UINT_PTR y )
{
	GET_LINE_INFO gli = { 0 };
	gli.flags = FLAG_LOGICAL;
	gli.yLine = y;
	gli.cch = Editor_GetLineW( hwndView, &gli, NULL );   // ヌル文字を含むサイズ
	std::vector<WCHAR> buf( gli.cch + 1 );
	Editor_GetLineW( hwndView, &gli, buf.data() );
	return std::wstring( buf.data() );
}

void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT_PTR nEmpty = 0;
	for( UINT_PTR y = 0; y < nLines; y++ ){
		if( GetLine( hwndView, y ).empty() )  nEmpty++;
	}
	WCHAR sz[100];
	swprintf_s( sz, L"%Iu of %Iu lines are empty.", nEmpty, nLines );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

`FLAG_LOGICAL` を指定すると、長い行がウィンドウで折り返されていても、1 行と数えます。[文書内の位置を指定する (チュートリアル)](positions)を参照してください。

## すべての行を変更する

次の例では、各行の先頭に「> 」を挿入します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_Redraw( hwndView, FALSE );   // 変更中は描画しない
	Editor_Info( hwndView, EI_COMBINE_HISTORY, TRUE );   // すべての変更を 1 回で元に戻せるようにする
	for( UINT_PTR y = Editor_GetLines( hwndView, POS_LOGICAL_W ); y-- > 0; ){
		POINT_PTR pt = { 0, (LONG_PTR)y };
		Editor_SetCaretPosEx( hwndView, POS_LOGICAL_W, &pt, FALSE );
		Editor_InsertW( hwndView, L"> ", true );
	}
	Editor_Info( hwndView, EI_COMBINE_HISTORY, FALSE );
	Editor_Redraw( hwndView, TRUE );
}
```

- ループは、最後の行から最初の行に向かって実行します。こうすると、行を挿入したり削除したりしても、まだ処理していない行の位置は変わりません。
- [`Editor_Redraw`](../macro/editor_redraw) は、ウィンドウの描画を停止します。これにより、プラグインが大幅に速くなります。
- `EI_COMBINE_HISTORY` は、複数の変更を 1 つにまとめます。そのため、ユーザーは \[元に戻す\] を 1 回実行するだけで済みます。最後に必ず FALSE に戻してください。

文書の行数が多い場合、1 行ごとに挿入すると時間がかかります。その場合は、新しい内容を 1 つの文字列として作成してから一度に挿入するか、正規表現を使用してください。次の 1 行は、上の例と同じ処理をしますが、最後の改行の後にある空の行は変更しません。

```cpp
Editor_FindReplace( hwndView, FLAG_REPLACE_ALL | FLAG_FIND_REG_EXP | FLAG_FIND_NO_PROMPT, L"^", L"> ", NULL, NULL );
```

## 関連項目

- [Editor\_GetLineW](../macro/editor_getlinew)
- [Editor\_GetLines](../macro/editor_getlines)
- [Editor\_Info](../macro/editor_info)
- [大きなファイルを処理する (チュートリアル)](large_files)
- [便利な補助関数を使用する (チュートリアル)](helpers)
