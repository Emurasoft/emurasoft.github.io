# PIVOT\_TABLE\_INFO

[EE\_PIVOT\_TABLE メッセージ](../message/ee_pivot_table) で使用します。

```cpp
typedef struct _PIVOT_TABLE_INFO {
	UINT cbSize;
	int iRow;
	int iColumn;
	int iValue;
	UINT nFlags;
	UINT nSortRow;
	UINT nSortColumn;
	int nDecimalPlaces;
	LPCWSTR pszLocale;
	LPCWSTR pszTotalRowLabel;
	LPCWSTR pszTotalColLabel;
} PIVOT_TABLE_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( PIVOT\_TABLE\_INFO )を指定します。

`iRow`

新規ピボット テーブルで行に展開する CSV 文書の列のインデックスを指定します。最初の列は 0 です。

`iColumn`

新規ピボット テーブルで列に展開する CSV 文書の列のインデックスを指定します。最初の列は 0 です。-1 を指定すると、ピボット テーブルの値の列は 1 つだけになります。

`iValue`

新規ピボット テーブルで値に展開する CSV 文書の列のインデックスを指定します。最初の列は 0 です。-1 を指定すると、`iColumn` で指定した列が使用されます。`iColumn` と `iValue` の両方を -1 にすることはできません。

`nFlags`

次の値の組み合わせを指定することができます。

| 値 | 説明 |
| --- | --- |
| PIVOT\_TYPE\_COUNT | 値の数。 |
| PIVOT\_TYPE\_SUM | 値の合計。 |
| PIVOT\_TYPE\_AVERAGE | 値の平均値。 |
| PIVOT\_TYPE\_MAX | 最大値。 |
| PIVOT\_TYPE\_MIN | 最小値。 |
| PIVOT\_FLAG\_TOTAL\_ROW | 各行の合計を示す列を追加します。`iColumn` が -1 の場合、このフラグは無視されます。 |
| PIVOT\_FLAG\_TOTAL\_COL | 各列の合計を示す行を追加します。 |

`nSortRow`

行に適用する並べ替えのためのフラグの組み合わせを指定します。0 の場合、並べ替えは行われません。

| 値 | 説明 |
| --- | --- |
| NORM\_IGNORECASE | 大文字と小文字を区別しないで並べ替えます。 |
| NORM\_IGNOREKANATYPE | ひらがなとカタカナを区別しないで並べ替えます。 |
| NORM\_IGNORENONSPACE | 場所を取らない文字を区別しないで並べ替えます。 |
| NORM\_IGNORESYMBOLS | 記号を無視して並べ替えます。 |
| NORM\_IGNOREWIDTH | 半角文字と全角文字の違いは無視されます。例えば、「Ｃａｔ」と「cat」は同一とみなされます。全角文字は中国語と日本語の文章で使用されているフォーマットです。 |
| SORT\_ASCEND | 昇順に並べ替えます。このフラグが指定されていない場合は、降順に並べ替えます。 |
| SORT\_BINARY\_COMPARISON | ロケールを無視して、高速にバイナリ比較を行います。 |
| SORT\_DATE | 日付と時刻で並べ替えます。 |
| SORT\_DESCEND | 降順に並べ替えます。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_ENABLED | 並べ替えを有効にします。このフラグが指定されていない場合は、並べ替えを行いません。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。Version 26.5.3 以前では、この値を指定すると E\_INVALIDARG を返します。代わりに、SORT\_TEXT と SORT\_DIGITSASNUMBERS を組み合わせて使用してください。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`nSortColumn`

列に適用する並べ替えのためのフラグの組み合わせを指定します。0 の場合、並べ替えは行われません。使用できるフラグは `nSortRow` パラメーターと同じです。

`nDecimalPlaces`

値の小数点以下の桁数を指定します。0 を指定すると、すべての値は整数として読み取られ、各セルの小数点以下の数字は無視されます。PIVOT\_TYPE\_COUNT では、この値は使用されません。

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、\[カスタマイズ\] ダイアログ ボックスの \[並べ替え\] ページで指定されているロケールを使用します。

`pszTotalRowLabel`

行の合計値に使用するヘディングのラベルを指定します。このパラメーターは、 `nFlags` パラメーターに PIVOT\_FLAG\_TOTAL\_ROW が指定されている場合のみ使用されます。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

`pszTotalColLabel`

列の合計値に使用するヘディングのラベルを指定します。このパラメーターは、 `nFlags` パラメーターに PIVOT\_FLAG\_TOTAL\_COL が指定されている場合のみ使用されます。ラベルは、MAX\_TOTAL\_LABEL (80) 文字未満である必要があります。

## バージョン

Version 21.4 以上で利用できます。
