# MANAGE\_DUPLICATES\_INFO

[EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) メッセージで使用します。

```cpp
typedef struct _MANAGE_DUPLICATES_INFO {
	UINT nVer;
	UINT nFlags;
	INT_PTR nFound;
	int nNumOfColumns;
	int* anColumns;
	int nNumOfColumnsToCombine;
	int* anColumnsToCombine;
	LPCWSTR pszInsert;
	UINT nCombineFlags;
	LPCWSTR pszLocale;
} MANAGE_DUPLICATES_INFO;
```

## フィールド

`nVer`

この構造体のバージョンを指定します。VER\_MANAGE\_DUPLICATES\_INFO を指定する必要があります。

`nFlags`

次の値を組み合わせて指定します。

| 値 | 説明 |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | 隣接する行のみを調べます。このフラグは文書が既に並べ替えられている場合に使用すると便利です。 |
| MANAGE\_DUPLICATES\_BOOKMARK | 重複行にブックマークを設定します。このフラグが指定されていない場合は、重複行を削除します。 |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | 大文字と小文字を区別しません。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | CSV 文書の場合、空のセルを無視します。複数の列が指定されている場合、無視されるのは、指定した列のすべてのセルが空のときだけです。Version 17.6 以上で利用できます。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | 空行を無視します。 |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | 各重複のすべての行を削除、または各重複のすべての行にブックマークを設定します。 |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | 箱型選択または複数選択が存在する時、選択された文字列のみを調べます。plugin.h では、この定数の名前は "DUPLIDATES" と綴られています。Version 19.0 以上で利用できます。 |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | 選択した行のみを調べます。 |

`nFound`

削除またはブックマークされた (既にブックマークされている行も含む) 行数が格納されます。

`nNumOfColumns`

`anColumns` フィールドに指定されている列の数を指定します。これが 0 だと行全体が調べられます。

`anColumns`

重複行を調べる列の 0 を基底とするインデックスの配列を指定します。 `nNumOfColumns` フィールドが 0 の場合 NULL を指定することができます。

`nNumOfColumnsToCombine`

`anColumnsToCombine` フィールドに指定されている列の数を指定します。

`anColumnsToCombine`

結合する列の 0 を基底とするインデックスの配列を指定します。 `nNumOfColumnsToCombine` フィールドが 0 の場合 NULL を指定することができます。列は、`nNumOfColumns` が 0 より大きい場合のみ結合されます。それ以外の場合、`anColumnsToCombine`、`pszInsert`、`nCombineFlags`、`pszLocale` は無視されます。

`pszInsert`

CSV 文書の上下隣の重複したセルを結合する時に挿入する文字列を指定します。何も挿入しない場合は、空の文字列を指定します。Version 26.5.3 以前では、セルを結合する場合は NULL を指定できず、結合しない場合は NULL を指定する必要があります。

`nCombineFlags`

次の値の組み合わせを指定します。文字列を並べ替えるには SORT\_ENABLED を指定する必要があり、他のフラグと組み合わせて並べ替えの動作を指定します。重複した文字列を削除するには SORT\_DELETE\_DUPLICATE を指定する必要があります。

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
| SORT\_DELETE\_DUPLICATE | 重複した文字列を削除します。 |
| SORT\_DIGITSASNUMBERS | \[AからZへ並べ替え\] コマンドまたは \[ZからAへ並べ替え\] コマンドを使用時でも、数字が数として扱われます。例えば、「2」は「10」の前に並べ替えられます。 |
| SORT\_ENABLED | 文字列を並べ替えます。 |
| SORT\_IGNORE\_PREFIX | 数字を並べ替える際、先頭の数字以外の文字は無視されます。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。Version 19.8 以上で利用できます。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REMOVE\_EMPTY | 空の文字列を削除します。Version 20.0 以上で利用できます。 |
| SORT\_REVERSE | 逆順に並べ替えます。Version 19.0 以上で利用できます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、カスタマイズ ダイアログ ボックスで指定されているロケールを使用します。

## バージョン

Version 16.4 以上で利用できます。
