# Editor\_InsertClip

クリップボード履歴にある特定の位置にテキストを入力します。このインライン関数を使うか、または [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを直接送ることができます。

```cpp
UINT Editor_InsertClip( HWND hwnd, LPCWSTR pszText, UINT iPos, UINT nFlags );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`pszText`

挿入されたテキストを指定します。

`iPos`

テキストを挿入するクリップボード履歴の位置を指定します。その位置が存在しない場合、テキストは最後に追加されます。

`nFlags`

挿入するテキストのフォーマットを指定します。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています。 |
| SEL\_TYPE\_LINE | 行単位で選択されています。 |
| SEL\_TYPE\_BOX | 箱型選択されています。 |
| SEL\_TYPE\_CELL | CSV 文書のセル単位で選択されています。 |

## 戻り値

戻り値は、新しいテキストが挿入されたクリップボード履歴にある位置です。失敗すると、戻り値は -1 になります。

## バージョン

Version 9.00 以上で利用できます。
