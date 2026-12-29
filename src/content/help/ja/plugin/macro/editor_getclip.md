# Editor\_GetClip

クリップボード履歴の指定した位置にあるテキストを取得します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
UINT Editor_GetClip( HWND hwnd, LPWSTR pszBuf, UINT cchBuf, UINT iPos, UINT* pnFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszBuf`

テキストを受信するバッファーを指定します。

`cchBuf`

バッファーのサイズを、終端 NULL 文字を含めて文字単位で指定します。0 を指定すると、必要なサイズのみが返されます。この場合、`pszBuf` は NULL にすることができます。バッファーがクリップボード履歴の項目に対して小さすぎる場合、テキストはコピーされません。

`iPos`

クリップボード履歴の中の位置を指定します。(UINT)-1 を指定すると、クリップボード履歴ではなく実際のクリップボードの中身を取得します。クリップボード履歴が空の場合、戻り値は -1 になります。

`pnFlags`

実際のクリップボード フォーマットを受け取る変数へのポインターを指定します。このポインターは NULL にできません。この変数は入力としても読み取られるため、呼び出す前に初期化してください。0 を指定するか、クリップボード履歴にあるテキストの HTML 形式を取得するには CI\_FLAG\_HTML を指定します。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | クリップボードのフォーマットは通常のテキストです。 |
| SEL\_TYPE\_LINE | クリップボードのフォーマットは行単位のテキストです。 |
| SEL\_TYPE\_BOX | クリップボードのフォーマットは箱型選択のテキストです。 |
| SEL\_TYPE\_CELL | クリップボードのフォーマットは CSV 文書のセルです。 |

## 戻り値

戻り値は、テキストを取得するために必要な pszBuf バッファーのサイズ (終端の NULL 文字を含めた文字数) です。メッセージが失敗すると、戻り値は -1 です。

## 例

次の例では、クリップボード履歴のすべての項目を \[アウトプット\] バーに出力します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	std::wstring strAll;
	for( UINT i = 0; ; i++ ){
		UINT nFlags = 0;
		const UINT nSize = Editor_GetClip( hwndView, NULL, 0, i, &nFlags );   // 項目のサイズ
		if( nSize == (UINT)-1 )  break;   // これ以上項目はない
		std::vector<WCHAR> buf( nSize );
		nFlags = 0;
		Editor_GetClip( hwndView, buf.data(), nSize, i, &nFlags );
		strAll += std::to_wstring( i ) + L": " + buf.data() + L"\r\n";
	}
	Editor_OutputString( hwndView, strAll.c_str(), FLAG_OPEN_OUTPUT | FLAG_CLEAR_OUTPUT );
}
```

## バージョン

Version 9.00 以上で利用できます。
