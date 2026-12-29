# 大きなファイルを処理する (チュートリアル)

EmEditor は、非常に大きなファイルを開くためによく使われています。小さなファイルでは問題のないプラグインでも、ファイルが何ギガバイトもあると、遅くなったり、メモリを使いすぎたりすることがあります。 {{win}}

## 速い方法

次の時間は、524,288 行の文書でテストした結果です。どの方法でも、`ERROR` で始まる行を数えます。

| 方法 | 時間 |
| --- | --- |
| `Editor_FindReplace` で 1 回検索する | 0.01 秒 |
| `Editor_GetTextW` で文書全体の文字列をコピーする | 0.01 秒 |
| `Editor_GetLineW` を行ごとに呼び出す | 0.2 秒 |

- **検索**では、文字列を入れるメモリが必要ないため、大きなファイルに最も適しています。
- **文書全体のコピー**では、1 文字につき 2 バイトが必要です。英語で書かれた 1 GB のファイルでは、約 2 GB のメモリになります。`Editor_GetTextW` は、約 2,147,483,647 文字を超える文字列を返すことができません。
- **行ごとの処理**では、わずかなメモリしか必要なく、文字列に対してどのような処理でも行えます。

## EmEditor に数えさせる

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	POINT_PTR pt;
	Editor_GetCaretPos( hwndView, POS_LOGICAL_W, &pt );
	UINT64 nTotal = 0;
	Editor_FindReplace( hwndView, FLAG_FIND_COUNT | FLAG_FIND_REG_EXP | FLAG_FIND_CASE | FLAG_FIND_NO_PROMPT, L"^ERROR", NULL, &nTotal, NULL );
	Editor_SetCaretPos( hwndView, POS_LOGICAL_W, &pt );   // 検索により、一致する文字列も選択されている
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

[`Editor_Sort`](../macro/editor_sort)、[`Editor_ManageDuplicates`](../macro/editor_manageduplicates)、[`Editor_Filter`](../macro/editor_filter)、[`Editor_Convert`](../macro/editor_convert) などの関数も、大きなファイルで使用できます。

## 行ごとに取得する

次の例では、すべての行に 1 つのバッファーを使用し、進行状況をステータス バーに表示します。ユーザーが ESC キーを押すと停止します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nLines = Editor_GetLines( hwndView, POS_LOGICAL_W );
	UINT64 nTotal = 0;
	std::vector<WCHAR> buf( 4096 );
	for( UINT_PTR y = 0; y < nLines; y++ ){
		GET_LINE_INFO gli = { 0 };
		gli.flags = FLAG_LOGICAL;
		gli.yLine = y;
		const UINT_PTR nSize = Editor_GetLineW( hwndView, &gli, NULL );
		if( nSize > buf.size() )  buf.resize( nSize );   // バッファーは次の行でも使用する
		gli.cch = buf.size();
		Editor_GetLineW( hwndView, &gli, buf.data() );
		if( wcsncmp( buf.data(), L"ERROR", 5 ) == 0 )  nTotal++;

		if( y % 100000 == 0 ){
			WCHAR sz[80];
			swprintf_s( sz, L"%d%%  (Press ESC to cancel)", (int)( y * 100 / nLines ) );
			Editor_SetStatusW( hwndView, sz );
			if( GetAsyncKeyState( VK_ESCAPE ) < 0 )  return;
		}
	}
	WCHAR sz[80];
	swprintf_s( sz, L"%llu errors", nTotal );
	Editor_SetStatusW( hwndView, sz );
}
```

## 大きな数値を使用する

ファイルの行数は、40 億を超えることがあります。行と位置には `UINT_PTR` または `LONG_PTR` を、件数には `UINT64` を使用してください。`int` や `UINT` では足りません。コンパイラーが警告 C4244 または C4267 を表示した場合は、このような箇所がないか確認してください。

## 高速ビュー モードとディスク ベース

EmEditor は、非常に大きなファイルを、メモリの使用量が少ない方法で開きます。次の例では、文書がどの方法で開かれているかを表示します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const bool bFastView = Editor_Info( hwndView, EI_GET_FAST_VIEW, 0 ) > 0;
	const bool bLarge = Editor_Info( hwndView, EI_IS_LARGE_DOC, 0 ) != 0;
	const bool bReadOnly = Editor_Info( hwndView, EI_GET_READ_ONLY, 0 ) != 0;
	WCHAR sz[100];
	swprintf_s( sz, L"Fast View: %d, very large: %d, read-only: %d", bFastView, bLarge, bReadOnly );
	Editor_SetStatusW( hwndView, sz );
}
```

高速ビュー モードでも、プラグインは同じ関数を使用して、文字列の取得と変更、カーソルの移動、検索を行えます。ただし、一部の関数は使用できないため、戻り値を確認してください。

文書が書き換え禁止の場合、変更しようとしても何も起こりません。時間のかかる処理の前に、`EI_GET_READ_ONLY` で確認してください。

## 関連項目

- [各行を処理する (チュートリアル)](lines)
- [検索、置換する (チュートリアル)](search)
- [時間のかかる処理をバックグラウンドで実行する (チュートリアル)](thread)
- [Editor\_Info](../macro/editor_info)
- [プラグインを高速化する (チュートリアル)](speed)
