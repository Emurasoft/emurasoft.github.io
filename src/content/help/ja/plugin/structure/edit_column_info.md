# EDIT\_COLUMN\_INFO

[EE\_EDIT\_COLUMN メッセージ](../message/ee_edit_column) で使用します。

```cpp
typedef struct _EDIT_COLUMN_INFO {
	UINT cbSize;
	UINT nFlags;
	int iColumn1;
	int iColumn2;
	int iColumnTo;
	LPCWSTR pszInsert;
	UINT nCombineFlags;
	LPCWSTR pszLocale;
} EDIT_COLUMN_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ、sizeof( EDIT\_COLUMN\_INFO )を指定します。

`nFlags`

次の値のいずれかを指定することができます。

| 値 | 意味 |
| --- | --- |
| COLUMN\_MOVE | `iColumn1` から `iColumn2` までの列を `iColumnTo` の前に移動します。 |
| COLUMN\_COPY | `iColumn1` から `iColumn2` までの列を `iColumnTo` の前にコピーします。 |
| COLUMN\_CONCAT | `iColumn1` から `iColumn2` までの列を連結します。オプションとして `pszInsert` を区切りとして使用することができます。 |
| COLUMN\_COALESCE | `iColumn1` から `iColumn2` までの列を、最初の空でない値を使用して、結合します。 |
| COLUMN\_DELETE | `iColumn1` から `iColumn2` までの列を削除します。Version 21.0 以上で利用できます。 |
| COLUMN\_SELECT | `iColumn1` から `iColumn2` までの列を選択します。Version 21.0 以上で利用できます。 |
| COLUMN\_SELECT\_NO\_HEADINGS | `iColumn1` から `iColumn2` までの列をヘディングを除き選択します。Version 21.0 以上で利用できます。 |

`iColumn1`

メッセージを適用する最初の列のインデックスを 1 から始まる値で指定します。

`iColumn2`

メッセージを適用する最後の列のインデックスを 1 から始まる値で指定します。

`iColumnTo`

COLUMN\_MOVE または COLUMN\_COPY が指定されていると、どの列の前に移動またはコピーするかを、列のインデックス (1 から始まる値) で指定します。このフィールドは COLUMN\_MOVE または COLUMN\_COPY が選択されている場合のみ使用されます。最後の列の後に移動またはコピーするには、列の数 + 1 を指定します。

`pszInsert`

列を連結する際に使用する区切り文字列を指定します。このフィールドは COLUMN\_CONCAT が選択されている場合のみ使用されます。

`nCombineFlags`

次の値の組み合わせを指定します。文字列を並べ替えるには SORT\_ENABLED を指定する必要があり、他のフラグと組み合わせて並べ替えの動作を指定します。重複した文字列を削除するには SORT\_DELETE\_DUPLICATE を指定する必要があります。このフィールドは、 `nFlags` フィールドに COLUMN\_CONCAT を指定したときのみ使用されます。このフィールドは省略できます。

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
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。 |
| SORT\_LENGTH | 文字数で並べ替えます。 |
| SORT\_LENGTH\_VIEW | \[短い文字列から長い文字列へ並べ替え\] コマンドまたは \[長い文字列から短い文字列へ並べ替え\] コマンドを使用時、全角文字が2文字として扱われます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_GROUP\_IDENTICAL | 出現頻度で並べ替える時、同じ文字列をグループ化します。SORT\_OCCURRENCE と共に指定する必要があります。Version 19.8 以上で利用できます。 |
| SORT\_OCCURRENCE | 出現頻度で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REMOVE\_EMPTY | 空の文字列を削除します。Version 20.0 以上で利用できます。 |
| SORT\_REVERSE | 逆順に並べ替えます。 |
| SORT\_STABLE | 常に順位の位置関係を保ったままソートを行います。このフラグが指定されていると、指定されていない場合に比べて、通常、遅くなります。 |
| SORT\_STRINGSORT | 句読点が記号と同様に扱われます。 |
| SORT\_TEXT | テキストを並べ替えます。 |
| SORT\_WORDS | 単語数で並べ替えます。 |

`pszLocale`

並べ替えで使用するロケールを指定します。これが空の場合、\[カスタマイズ\] ダイアログ ボックスの \[並べ替え\] ページで指定されているロケールを使用します。

## バージョン

Version 19.7 以上で利用できます。
