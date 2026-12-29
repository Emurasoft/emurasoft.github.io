# UNPIVOT\_INFO

[EE\_UNPIVOT メッセージ](../message/ee_unpivot) で使用します。

```cpp
typedef struct _UNPIVOT_INFO {
	UINT cbSize;
	UINT nFlags;
	LPCWSTR pszSelect;
	LPCWSTR pszAttrLabel;
	LPCWSTR pszValueLabel;
	int nFooter;
} UNPIVOT_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( UNPIVOT\_INFO )を指定します。

`nFlags`

使用されません。0 である必要があります。

`pszSelect`

ピボット解除する列を選択する文字列を指定します。例: "2-5"、"3-"、"1,3,5"。このフィールドは空にすることができません。列の番号は 1 を基底とします。列のヘディングを指定することもできます。

`pszAttrLabel`

属性として作成される列のヘディングのラベルを指定します。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

`pszValueLabel`

値として作成される列のヘディングのラベルを指定します。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

`nFooter`

フッターの行数を指定します。フッターの領域は変換されず、文書から削除されます。

## バージョン

Version 21.4 以上で利用できます。
