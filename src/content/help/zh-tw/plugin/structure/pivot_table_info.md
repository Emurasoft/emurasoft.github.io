# PIVOT\_TABLE\_INFO

用於 [EE\_PIVOT\_TABLE](../message/ee_pivot_table) 訊息。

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

## 欄位

`cbSize`

指定 sizeof( PIVOT\_TABLE\_INFO )。

`iRow`

指定 CSV 文件的資料欄的索引，用於延伸到新樞紐分析表中的資料列。第一欄為 0。

`iColumn`

指定 CSV 文件的資料欄的索引，用於延伸到新樞紐分析表中的資料欄。第一欄為 0。如果為 -1，樞紐分析表只有一個值的欄。

`iValue`

指定 CSV 文件的資料欄的索引，用於延伸到新樞紐分析表中的值。第一欄為 0。如果為 -1，則使用由 `iColumn` 指定的欄。`iColumn` 和 `iValue` 不能同時為 -1。

`nFlags`

指定下面的值的組合。

| 值 | 含義 |
| --- | --- |
| PIVOT\_TYPE\_COUNT | 值的數量。 |
| PIVOT\_TYPE\_SUM | 值的總和。 |
| PIVOT\_TYPE\_AVERAGE | 值的平均值。 |
| PIVOT\_TYPE\_MAX | 最大的值。 |
| PIVOT\_TYPE\_MIN | 最小的值。 |
| PIVOT\_FLAG\_TOTAL\_ROW | 新增一欄，包含每一列的總值。如果 `iColumn` 為 -1，則會忽略此旗標。 |
| PIVOT\_FLAG\_TOTAL\_COL | 新增一行，包含每一欄的總值。 |

`nSortRow`

指定應用於資料列的排序旗標組合。如果此項為 0，則不會執行排序。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元比較相等。 |
| NORM\_IGNORENONSPACE | 忽略非空格字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差異。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 使用更快的二進位排序算法進行排序，該算法忽略地區設定資訊。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DESCEND | 以遞減順序排序。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也按數字排序。 |
| SORT\_ENABLED | 啟用排序。如果未指定此旗標，則不進行排序。 |
| SORT\_IGNORE\_PREFIX | 使用按數字升序排序或按數字降序排序命令時，將忽略開頭非數字字元。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。 |
| SORT\_LENGTH | 按字元數對字串進行排序。 |
| SORT\_LENGTH\_VIEW | 使用按文字長度從短到長排序或按文字長度從長到短排序命令時，全形字元被視為 2 個字元。 |
| SORT\_NUM | 對數字進行排序。在 26.5.3 和更早的版本中，此值會返回 E\_INVALIDARG。請改為合用 SORT\_TEXT 和 SORT\_DIGITSASNUMBERS。 |
| SORT\_GROUP\_IDENTICAL | 按出現次數排序時將相同的字串群組。 必須用 SORT\_OCCURRENCE 指定。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_STABLE | 使用穩定排序。穩定排序會維護相同記錄的相對順序，但會比較慢。 |
| SORT\_STRINGSORT | 標點符號的處理方式與符號相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按單字數對字串進行排序。 |

`nSortColumn`

指定包含要應用於資料欄的排序旗標的組合。如果此項為 0，則不會執行排序。這些旗標與 `nSortRow` 參數相同。

`nDecimalPlaces`

指定值的小數位數。如果此值為 0，所有值都會作為整數讀取，並忽略每個儲存格中小數點之後的數字。PIVOT\_TYPE\_COUNT 不使用此值。

`pszLocale`

指定用於排序的地區設定，例如：「en-US」。如果此項為空或省略，則使用在 **自訂** 對話方塊的 **排序** 頁面中指定的地區設定。

`pszTotalRowLabel`

指定列的總值的標題標籤。只有在 `nFlags` 參數中指定 PIVOT\_FLAG\_TOTAL\_ROW 時才使用此參數。標籤必須少於 MAX\_TOTAL\_LABEL (80) 個字元。

`pszTotalColLabel`

指定欄的總值的標題標籤。只有在 `nFlags` 參數中指定 PIVOT\_FLAG\_TOTAL\_COL 時才使用此參數。標籤必須少於 MAX\_TOTAL\_LABEL (80) 個字元。

## 版本

支援 EmEditor Professional 21.4 或之後的版本。
