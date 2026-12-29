# ATTR\_INFO

[EE\_GET\_ATTR](../message/ee_get_attr) メッセージで使用します。

```cpp
typedef struct _ATTR_INFO {
	size_t cbSize; // in
	POINT_PTR ptLogical; // in
	UINT nFlags; // in
	UINT nAttr; // out
	WCHAR szConfigScope[MAX_CONFIG_NAME]; // out
	WCHAR szConfigDoc[MAX_CONFIG_NAME]; // out
} ATTR_INFO;
```

## フィールド

`cbSize`

\[入力\] このデータ構造体のサイズ (バイト単位)。 [EE\_GET\_ATTR](../message/ee_get_attr) メッセージを送る前にこのメンバーを sizeof( ATTR\_INFO ) に設定します。

`ptLogical`

\[入力\] 情報を取得する論理座標の位置を指定します。

`nFlags`

\[入力\] 次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| AI\_NEED\_CONFIG\_SCOPE | アクティブな文書の指定した位置の構成 (スコープ) の名前が必要です。 |
| AI\_NEED\_CONFIG\_DOC | アクティブな文書に選択されている構成の名前が必要です。 |
| AI\_NEED\_ATTR\_SUB | 指定した位置の属性 (nAttr) が必要です。 |
| AI\_NEED\_ALL | 上記のすべての情報が必要です。 |

`nAttr`

\[出力\] このメンバーは次のいずれかの値を含みます。

| 値 | 説明 |
| --- | --- |
| ATTR\_NONE | 通常のテキスト。 |
| ATTR\_COMMENT | コメント。 |
| ATTR\_DOUBLE\_QUOTE | 二重引用符の内側。 |
| ATTR\_SINGLE\_QUOTE | 単一引用符の内側。 |
| ATTR\_TAG | タグの内側。 |

`szConfigScope`

\[入力、出力\] nFlags が AI\_NEED\_CONFIG\_SCOPE を含む場合に、このメンバーはアクティブな文書の指定した位置の構成 (スコープ) の名前を含みます。呼び出す前に毎回、このメンバーに空の文字列を設定してください。設定しない場合、以前の文字列が残ることがあります。

`szConfigDoc`

\[出力\] nFlags が AI\_NEED\_CONFIG\_DOC を含む場合に、このメンバーはアクティブな文書に選択されている構成の名前を含みます。

## バージョン

Version 9.00 以上で利用できます。
