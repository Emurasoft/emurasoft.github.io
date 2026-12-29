# HISTORY\_INFO

[EVENT\_HISTORY イベント](../event/index) で使用します。

```cpp
typedef struct _HISTORY_INFO {
	size_t cbSize;
	UINT nFlags;
	POINT_PTR ptTop;
	POINT_PTR ptBottom;
	UINT nChar;
	LPCWSTR pszString;
} HISTORY_INFO;
```

## フィールド

`cbSize`

このデータ構造体のバイトのサイズ。EVENT\_HISTORY イベントを受け取る前にこのメンバーを sizeof( HISTORY\_INFO ) に設定します。

`nFlags`

次の値の組み合わせです。HISTORY\_TYPE\_MASK でマスクした値が、HISTORY\_INSERT\_CHAR などの操作の種類です。plugin.h で定義されている他の HISTORY\_\* の種類やフラグが設定されることもあります。

| 値 | 説明 |
| --- | --- |
| HISTORY\_INSERT\_CHAR | 文字が挿入されました。 |
| HISTORY\_BACK\_SPACE | BackSpace キーが押されて文字が削除されました。 |
| HISTORY\_DELETE\_CHAR | Delete キーが押されて文字が削除されました。 |
| HISTORY\_INSERT\_STRING | 文字列が挿入されました。 |
| HISTORY\_DELETE\_STRING | 文字列が削除されました。 |
| HISTORY\_MODIFIED | 文書が変更されました。 |
| HISTORY\_COMBINED | この履歴イベントは前のイベントと結合されます。 |
| HISTORY\_CR\_ONLY | 削除された文字は CR のみでした。 |
| HISTORY\_LF\_ONLY | 削除された文字は LF のみでした。 |
| HISTORY\_SEL\_BOX | 挿入された文字列は箱型選択でした。 |
| HISTORY\_INSIDE\_UNDO | 元に戻すコマンドの中での操作です。 |
| HISTORY\_INSIDE\_REDO | やり直しコマンドの中での操作です。 |

EmEditor は、内部で使用する変更について、これ以外の値を送ることもあります。この表にない値は無視してください。

`ptTop`

このメンバーは以前のカーソル位置を含みます。nFlags メンバーが HISTORY\_INSERT\_STRING を含む場合、このメンバーは選択範囲の開始位置です。

`ptBottom`

nFlags メンバーが HISTORY\_INSERT\_STRING を含む場合、このメンバーは選択範囲の終了位置です。それ以外の場合、このメンバーは無視されます。

`nChar`

種類が HISTORY\_INSERT\_CHAR の場合、このメンバーは挿入された文字を含みます。種類が HISTORY\_BACK\_SPACE または HISTORY\_DELETE\_CHAR の場合、このメンバーは削除された文字を含みます。

`pszString`

種類が HISTORY\_DELETE\_STRING の場合、このメンバーは削除された文字列を含みます。種類が HISTORY\_INSERT\_STRING の場合、このメンバーは挿入された文字列を含むことがありますが、操作によっては空になります。挿入されたテキストを取得するには、`ptTop` と `ptBottom` を使用してください。

## バージョン

Version 9.00 以上で利用できます。
