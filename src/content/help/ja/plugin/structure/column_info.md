# COLUMN\_INFO

[SORT\_INFO 構造体](sort_info) で使用します。

```cpp
typedef struct _COLUMN_INFO {
	int iCol;
	UINT nFlags;
} COLUMN_INFO;
```

## フィールド

`iCol`

並べ替える列の 0 を基底とするインデックスを指定します。行全体で並べ替える場合は -1 を指定します。 [SORT\_INFO 構造体](sort_info) の `nFlags` フィールドに SORT\_COLUMNS が指定されている場合、列の並べ替えの基準となるセルを含む行の論理行番号を、0 を基底とする値で指定します。

`nFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| SORT\_ASCEND | 昇順に並べ替えます。 |
| SORT\_DESCEND | 降順に並べ替えます。 |
| SORT\_DATE | 日付と時刻を並べ替えます。 |
| SORT\_DELETE\_DUPLICATE | 行を並べ替える代わりに、重複行を削除します。 |
| SORT\_IPV4 | IPv4 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_IPV6 | IPv6 アドレスを並べ替えます。Version 18.9 以上で利用できます。 |
| SORT\_LENGTH | テキストの長さで並べ替えます。 |
| SORT\_NUM | 数字を並べ替えます。 |
| SORT\_OCCURRENCE | 出現回数で並べ替えます。 |
| SORT\_RANDOM | ランダムに並べ替えます。 |
| SORT\_REVERSE | 逆順に並べ替えます。Version 19.0 以上で利用できます。 |
| SORT\_SIMILARITY | 現在の行との類似度で並べ替えます。Version 25.3 以上で利用できます。 |
| SORT\_TEXT | テキストを ABC 順で並べ替えます。 |
| SORT\_WORDS | テキストを単語数で並べ替えます。 |

並べ替えの種類 (SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4、SORT\_IPV6) は、いずれか 1 つのみ指定できます。

## バージョン

Version 16.4 以上で利用できます。
