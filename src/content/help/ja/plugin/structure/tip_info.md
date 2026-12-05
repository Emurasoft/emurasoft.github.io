# TIP\_INFO

[EE\_SHOW\_TIP](../message/ee_show_tip) メッセージで使用します。

```cpp
typedef struct _TIP_INFO {
	UINT cbSize;
	LPCWSTR pszTip;
	POINT_PTR ptCaret;
	POINT ptDev;
	UINT nFlags;
} TIP_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( TIP\_INFO )を指定します。

`pszTip`

ツール チップに表示するテキストを指定します。テキストの長さは 3,999 文字を超えることができません。文字列には、次の形式を使用して、クリック可能なテキストを含めることができます: "\<a href="url"\>clickable text\</a\>"

`ptCaret`

現在、使用されていません。

`ptDev`

現在、使用されていません。

`nFlags`

次の値の組み合わせを指定します。

|     |     |
| --- | --- |
| SHOW\_TIP\_ACTIVE\_STRING | マウス ポインターがポイントされているアクティブな文字列にツール チップを表示します。 |
| SHOW\_TIP\_CURRENT\_CARET | キャレット位置にツール チップを表示します。 |
| SHOW\_TIP\_CURRENT\_MOUSE | マウス ポインター位置にツール チップを表示します。 |
| SHOW\_TIP\_HIDE | 既にツール チップが表示されている場合、非表示にします。 |

## バージョン

Version 16.9 以上で利用できます。
