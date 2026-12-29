# Editor\_RemoveClip

クリップボード履歴にある特定の位置のテキストを消去します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
UINT Editor_RemoveClip( HWND hwnd, UINT iPos, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`iPos`

クリップボード履歴にある位置を指定します。

`nFlags`

次の値のいずれかを指定します。`iPos` が 0 の場合、クリップボードの内容も、クリップボード履歴の最初の項目に置換されます。これを防ぐには、CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP を組み合わせてください。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | クリップボード履歴から項目を削除します。 |
| SEL\_TYPE\_LINE | 項目が行単位のテキストの場合、通常のテキストに変更します。項目は削除されません。 |
| SEL\_TYPE\_BOX | 項目が箱型選択のテキストの場合、通常のテキストに変更します。項目は削除されません。 |

## 戻り値

戻り値はテキストが消去されたクリップボード履歴にある位置です。失敗すると、戻り値は -1 です。

## 例

次の例では、クリップボード履歴のすべての項目を削除します。クリップボード自体の内容は変わりません。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	while( Editor_RemoveClip( hwndView, 0, SEL_TYPE_CHAR | CI_FLAG_NO_UPDATE_REAL_CLIP ) != (UINT)-1 ){
	}
	Editor_SetStatusW( hwndView, L"The Clipboard history is empty." );
}
```

## バージョン

Version 9.00 以上で利用できます。
