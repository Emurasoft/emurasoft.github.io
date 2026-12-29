# COLUMN\_INFO

用於 [SORT\_INFO 結構](sort_info)。

```cpp
typedef struct _COLUMN_INFO {
	int iCol;
	UINT nFlags;
} COLUMN_INFO;
```

## 欄位

`iCol`

指定要排序的欄的索引，從零開始；如果要按整行排序，則指定 -1。如果在 [SORT\_INFO 結構](sort_info) 的 `nFlags` 欄位中指定了 SORT\_COLUMNS，則此欄位指定用其儲存格對欄進行排序的邏輯行號，從零開始。

`nFlags`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| SORT\_ASCEND | 按升序排序。 |
| SORT\_DESCEND | 按降序排序。 |
| SORT\_DATE | 排序日期和時間。 |
| SORT\_DELETE\_DUPLICATE | 刪除重複行，而不是對行進行排序。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_LENGTH | 按文字長度排序。 |
| SORT\_NUM | 排序數字。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REVERSE | 反向排序。支援 19.0 或之後的版本。 |
| SORT\_SIMILARITY | 依與目前的行的相似度排序。支援 25.3 或之後的版本。 |
| SORT\_TEXT | 按字母順序排序文字。 |
| SORT\_WORDS | 按字數排序文字。 |

只能指定其中一種排序類型 (SORT\_TEXT、SORT\_NUM、SORT\_DATE、SORT\_LENGTH、SORT\_WORDS、SORT\_OCCURRENCE、SORT\_RANDOM、SORT\_REVERSE、SORT\_SIMILARITY、SORT\_IPV4 和 SORT\_IPV6)。

## 版本

支援 EmEditor Professional Version 16.4 或之後的版本。
