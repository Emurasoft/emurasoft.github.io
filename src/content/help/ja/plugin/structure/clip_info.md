# CLIP\_INFO

[EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージで使用します。

```cpp
typedef struct _CLIP_INFO {
	size_t cbSize;
	LPWSTR pszBuf;
	UINT cchBuf;
	UINT iPos;
	UINT nAction;
	UINT nFlags;
} CLIP_INFO;
```

## フィールド

`cbSize`

このデータ構造体のバイトのサイズ。 [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを送る前にこのメンバーを sizeof( CLIP\_INFO ) に設定します。

`pszBuf`

テキストまたは入力されたテキストを受信するバッファーを指定します。

`cchBuf`

終端 NULL 文字を含めた文字のバッファーのサイズを指定します。

`iPos`

クリップボード履歴にある位置を指定します。 `nAction` が CI\_GET\_CLIP を指定してるときに (UINT)-1 を指定すると、クリップボード履歴ではなく実際のクリップボードの中身を取得します。

`nAction`

値を下記の中からひとつ指定します。

| 値 | 説明 |
| --- | --- |
| CI\_GET\_CLIP | クリップボード履歴にある特定の位置でテキストを取り込みます。 |
| CI\_INSERT\_CLIP | クリップボード履歴にある特定の位置でテキストを入力します。 |
| CI\_REMOVE\_CLIP | クリップボード履歴にある特定の位置でテキストを消去します。 |
| CI\_GET\_CLIP\_POS | クリップボード履歴にある現在の位置を取得します。 |
| CI\_SET\_CLIP\_POS | クリップボード履歴にある現在の位置を設定します。 |
| CI\_ROTATE\_CLIP | クリップボード履歴を回転させます。 `iPos` が正の値の場合、最初の項目が最後に移動します。 `iPos` が負の値 (たとえば (UINT)-1) の場合、最後の項目が最初に移動します。 |
| CI\_MOVE\_CLIP | クリップボード履歴にある指定の位置を別の位置に移動します。 |
| CI\_GET\_CLIP\_TYPE | テキストを取得せずに、指定した位置のクリップボード フォーマットを `nFlags` フィールドに取得します。 |
| CI\_CLIP\_AVAILABLE | クリップボード履歴にある指定した位置でテキストが利用できる場合、TRUE を返します。 `nFlags` に CI\_FLAG\_HTML を含む場合、HTML テキストが利用できる場合に TRUE を返します。位置が存在しない場合は -1 を返すため、戻り値は TRUE と比較してください。 |

`nFlags`

nAction が CI\_INSERT\_CLIP の場合、この値には挿入するテキストのフォーマットを指定します。nAction が CI\_REMOVE\_CLIP の場合、項目を削除するには SEL\_TYPE\_CHAR を指定します。SEL\_TYPE\_LINE または SEL\_TYPE\_BOX を指定すると、そのフォーマットの項目は通常のテキストに変更され、削除されません。 nAction が CI\_GET\_CLIP または CI\_GET\_CLIP\_TYPE の場合、この値は実際のクリップボード フォーマットで満たされます。nAction が CI\_MOVE\_CLIP の場合、移動先の位置を指定します。そうでなければ、下記のフラグを除き、この値は 0 でなければなりません。フォーマットが必要な場合は下記の中の一つになります。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | 文字単位で通常に選択されています |
| SEL\_TYPE\_LINE | 行単位で選択されています |
| SEL\_TYPE\_BOX | 箱型選択されています |
| SEL\_TYPE\_CELL | CSV 文書のセル単位で選択されています |

次の値をこのフィールドに組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 現在の実際のクリップボードの内容がクリップボード履歴によって置換されることを防ぎます。 |
| CI\_FLAG\_HTML | nAction が CI\_GET\_CLIP の場合、プレーン テキストの代わりに HTML テキストを取得します。nAction が CI\_CLIP\_AVAILABLE の場合、HTML テキストを確認します。 |

## バージョン

Version 9.00 以上で利用できます。
