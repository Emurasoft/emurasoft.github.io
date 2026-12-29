# GET\_COLOR\_INFO

[EE\_GET\_COLOR メッセージ](../message/ee_get_color) で使用します。

```cpp
typedef struct _GET_COLOR_INFO {
	UINT cbSize;
	BOOL bFind;
	UINT nIndex;
	COLORREF clrText;
	COLORREF clrBack;
	int nAttr;
} GET_COLOR_INFO;
```

## フィールド

`cbSize`

\[In\] データ構造体のサイズをバイト単位で指定します。 [EE\_GET\_COLOR](../message/ee_get_color) メッセージを送信する前に、sizeof( GET\_COLOR\_INFO ) を指定します。

`bFind`

\[in\] 検索の色を取得する場合には TRUE を、それ以外の部分の色を取得する場合には FALSE を指定します。

`nIndex`

\[in\] 色を取得するインデックスを指定します。bFind が FALSE の場合、インデックスは MAX\_SMART\_COLOR より小さい値である必要があります。bFind が TRUE の場合、インデックスの 0 は検索の色、1 以上は強調表示された検索文字列の色を表します。

`clrText`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) メッセージから戻ると、このフィールドには文字色が格納されます。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`clrBack`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) メッセージから戻ると、このフィールドには背景色が格納されます。この値は、RGB値、または次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| DEFAULT\_COLOR | Windows システム色が使用されます。 |
| TRANSPARENT\_COLOR | 透明色です。 |

`nAttr`

\[out\] [EE\_GET\_COLOR](../message/ee_get_color) メッセージから戻ると、このフィールドにはスタイルが格納されます。この値は、次のいずれかの値になります。

| 値 | 説明 |
| --- | --- |
| SMART\_COLOR\_FONT\_NORMAL | 通常のフォントです。 |
| SMART\_COLOR\_FONT\_UNDERLINE | 下線付きフォントです。 |
| SMART\_COLOR\_FONT\_BOLD | 太字フォントです。 |
| SMART\_COLOR\_FONT\_ITALIC | 斜体フォントです。 |
| SMART\_COLOR\_FONT\_WIGGLY | 波線が付いたフォントです。 |
| SMART\_COLOR\_FONT\_DOTTED | 線の場合、点線です。 |
| SMART\_COLOR\_FONT\_THICK\_LINE | 線の場合、太線です。 |

## バージョン

Version 14.4 以上で利用できます。
