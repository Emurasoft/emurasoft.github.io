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

このデータ構造体のサイズ (バイト単位)。 [EE\_CLIP\_HISTORY](../message/ee_clip_history) メッセージを送る前にこのメンバーを sizeof( CLIP\_INFO ) に設定します。

`pszBuf`

テキストを受け取るバッファー、または挿入するテキストを指定します。

`cchBuf`

バッファーのサイズを、終端 NULL 文字を含めて文字単位で指定します。CI\_GET\_CLIP で 0 を指定すると、必要なサイズのみが返されます。この場合、`pszBuf` は NULL にすることができます。バッファーがクリップボード履歴の項目に対して小さすぎる場合、テキストはコピーされません。

`iPos`

クリップボード履歴にある位置を指定します。 `nAction` が CI\_GET\_CLIP を指定しているときに (UINT)-1 を指定すると、クリップボード履歴ではなく実際のクリップボードの中身を取得します。クリップボード履歴が空の場合、戻り値は -1 になります。

`nAction`

値を下記の中からひとつ指定します。

| 値 | 説明 |
| --- | --- |
| CI\_GET\_CLIP | クリップボード履歴の指定した位置のテキストを取得します。 |
| CI\_INSERT\_CLIP | クリップボード履歴の指定した位置にテキストを挿入します。 |
| CI\_REMOVE\_CLIP | クリップボード履歴の指定した位置のテキストを削除します。 |
| CI\_GET\_CLIP\_POS | クリップボード履歴にある現在の位置を取得します。 |
| CI\_SET\_CLIP\_POS | クリップボード履歴にある現在の位置を設定します。 |
| CI\_ROTATE\_CLIP | クリップボード履歴を回転させます。 `iPos` が正の値の場合、最初の項目が最後に移動します。 `iPos` が負の値 (たとえば (UINT)-1) の場合、最後の項目が最初に移動します。Version 26.5.3 以前では、CI\_ROTATE\_CLIP を使用すると、移動する項目の文字列が壊れます。代わりに CI\_MOVE\_CLIP を使用してください。 |
| CI\_MOVE\_CLIP | クリップボード履歴にある指定の位置を別の位置に移動します。Version 20.1 以上で利用できます。 |
| CI\_GET\_CLIP\_TYPE | テキストを取得せずに、指定した位置のクリップボード フォーマットを `nFlags` フィールドに取得します。Version 22.0 以上で利用できます。 |
| CI\_CLIP\_AVAILABLE | クリップボード履歴にある指定した位置でテキストが利用できる場合、TRUE を返します。 `nFlags` に CI\_FLAG\_HTML を含む場合、HTML テキストが利用できる場合に TRUE を返します。位置が存在しない場合は -1 を返すため、戻り値は TRUE と比較してください。Version 21.0 以上で利用できます。 |

`nFlags`

nAction が CI\_INSERT\_CLIP の場合、この値には挿入するテキストのフォーマットを指定します。nAction が CI\_REMOVE\_CLIP の場合、項目を削除するには SEL\_TYPE\_CHAR を指定します。SEL\_TYPE\_LINE または SEL\_TYPE\_BOX を指定すると、そのフォーマットの項目は通常のテキストに変更され、削除されません。 nAction が CI\_GET\_CLIP または CI\_GET\_CLIP\_TYPE の場合、このフィールドに実際のクリップボード フォーマットが格納されます。nAction が CI\_MOVE\_CLIP の場合、移動先の位置を指定します。そうでなければ、下記のフラグを除き、この値は 0 でなければなりません。フォーマットが必要な場合は下記の中の一つになります。

| 値 | 説明 |
| --- | --- |
| SEL\_TYPE\_CHAR | クリップボードのフォーマットは通常のテキストです |
| SEL\_TYPE\_LINE | クリップボードのフォーマットは行単位のテキストです |
| SEL\_TYPE\_BOX | クリップボードのフォーマットは箱型選択のテキストです |
| SEL\_TYPE\_CELL | クリップボードのフォーマットは CSV 文書のセルです |
| SEL\_TYPE\_TSV | クリップボードには、Excel などの表計算ソフトでコピーされたセルがあります。この値は、`iPos` が (UINT)-1 の場合にのみ返されます。 |

nAction が CI\_MOVE\_CLIP の場合を除き、次の値をこのフィールドに組み合わせることができます。

| 値 | 説明 |
| --- | --- |
| CI\_FLAG\_NO\_UPDATE\_REAL\_CLIP | 現在の実際のクリップボードの内容がクリップボード履歴によって置換されることを防ぎます。 |
| CI\_FLAG\_HTML | nAction が CI\_GET\_CLIP の場合、プレーン テキストの代わりに HTML テキストを取得します。nAction が CI\_CLIP\_AVAILABLE の場合、HTML テキストを確認します。Version 21.0 以上で利用できます。`iPos` が (UINT)-1 の場合、このフラグを指定しても HTML テキストは取得されません。 |

## バージョン

Version 9.00 以上で利用できます。
