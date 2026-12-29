# Editor\_InsertClip

クリップボード履歴の指定した位置にテキストを挿入します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszText`

挿入するテキストを指定します。

`iPos`

テキストを挿入するクリップボード履歴の位置を指定します。その位置が存在しない場合、テキストは最後に追加されます。

`nFlags`

挿入するテキストのフォーマットを指定します。`iPos` が 0 の場合、クリップボードの内容も、クリップボード履歴の最初の項目に置換されます。これを防ぐには、CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP を組み合わせてください。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | クリップボードのフォーマットは通常のテキストです。 |
| SEL\_TYPE\_LINE | クリップボードのフォーマットは行単位のテキストです。 |
| SEL\_TYPE\_BOX | クリップボードのフォーマットは箱型選択のテキストです。 |
| SEL\_TYPE\_CELL | クリップボードのフォーマットは CSV 文書のセルです。 |

## 戻り値

戻り値は、新しいテキストが挿入されたクリップボード履歴にある位置です。失敗すると、戻り値は -1 になります。

## 例

次の例では、選択した文字列をクリップボード履歴の最後に追加します。クリップボード自体の内容は変わりません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT_PTR nSize = Editor_GetSelTextW( hwndView, 0, NULL );
	if( nSize <= 1 )  return;   // 何も選択されていない
	std::vector<WCHAR> buf( nSize );
	Editor_GetSelTextW( hwndView, nSize, buf.data() );
	const UINT iPos = Editor_InsertClip( hwndView, buf.data(), (UINT)-1, SEL_TYPE_CHAR );   // -1: 最後の項目の後ろ

	WCHAR sz[80];
	swprintf_s( sz, L"Added as entry %u.", iPos );
	Editor_SetStatusW( hwndView, sz );
}
```

## バージョン

Version 9.00 以上で利用できます。
