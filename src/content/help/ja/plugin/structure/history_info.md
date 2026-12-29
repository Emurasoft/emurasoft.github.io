# HISTORY\_INFO

[EVENT\_HISTORY イベント](../event/index) で使用します。このイベントは、高速ビュー モードでは送られません。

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

このデータ構造体のサイズ (バイト単位)。EVENT\_HISTORY イベントを受け取る前にこのメンバーを sizeof( HISTORY\_INFO ) に設定します。

`nFlags`

次の値の組み合わせです。HISTORY\_TYPE\_MASK でマスクした値が、HISTORY\_INSERT\_CHAR などの操作の種類です。plugin.h で定義されている他の HISTORY\_\* の種類やフラグが設定されることもあります。

| 値 | 説明 |
| --- | --- |
| HISTORY\_INSERT\_CHAR | 文字が挿入されました。 |
| HISTORY\_BACK\_SPACE | BackSpace キーが押されて文字が削除されました。 |
| HISTORY\_DELETE\_CHAR | Delete キーが押されて文字が削除されました。 |
| HISTORY\_INSERT\_STRING | 文字列が挿入されました。 |
| HISTORY\_DELETE\_STRING | 文字列が削除されました。 |
| HISTORY\_MODIFIED | この変更の前に、文書が既に変更されていました。入力された文字の場合、このフラグは設定されません。 |
| HISTORY\_COMBINED | この履歴イベントは前のイベントと結合されます。 |
| HISTORY\_CR\_ONLY | 削除された文字は CR のみでした。 |
| HISTORY\_LF\_ONLY | 削除された文字は LF のみでした。 |
| HISTORY\_SEL\_BOX | 挿入された文字列は箱型選択でした。 |
| HISTORY\_INSIDE\_UNDO | 元に戻すコマンドの中での操作です。 |
| HISTORY\_INSIDE\_REDO | やり直しコマンドの中での操作です。 |

EmEditor は、内部で使用する変更について、これ以外の値を送ることもあります。この表にない値は無視してください。

`ptTop`

変更の位置を 0 から始まる論理座標で示します。種類が HISTORY\_INSERT\_CHAR の場合は、挿入された文字の直後の位置です。種類が HISTORY\_BACK\_SPACE または HISTORY\_DELETE\_CHAR の場合は、削除された文字があった位置です。種類が HISTORY\_INSERT\_STRING の場合は、挿入された文字列の開始位置です。種類が HISTORY\_DELETE\_STRING の場合は、削除された文字列の開始位置だった場所です。

`ptBottom`

種類が HISTORY\_INSERT\_STRING の場合は、挿入された文字列の終了位置です。それ以外の場合、このメンバーを使用しないでください。

`nChar`

種類が HISTORY\_INSERT\_CHAR の場合、このメンバーは挿入された文字を含みます。種類が HISTORY\_BACK\_SPACE または HISTORY\_DELETE\_CHAR の場合、このメンバーは削除された文字を含みます。

`pszString`

種類が HISTORY\_DELETE\_STRING の場合、このメンバーは削除された文字列を含みます。種類が HISTORY\_INSERT\_STRING の場合、このメンバーは挿入された文字列を含むことがありますが、操作によっては空になります。挿入されたテキストを取得するには、`ptTop` と `ptBottom` を使用してください。

この構造体はコピーではありません。イベントの処理中に `ptTop` (種類が HISTORY\_INSERT\_STRING の場合は `ptBottom`) を変更すると、EmEditor がその位置にカーソルを移動することがあります。これを避けるには、構造体を変更しないでください。

## バージョン

Version 9.00 以上で利用できます。
