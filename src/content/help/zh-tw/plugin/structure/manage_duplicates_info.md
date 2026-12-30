# MANAGE\_DUPLICATES\_INFO

用於 [EE\_MANAGE\_DUPLICATES](../message/ee_manage_duplicates) 訊息。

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

## 欄位

`nVer`

指定結構的版本。必須指定 VER\_MANAGE\_DUPLICATES\_INFO。

`nFlags`

指定下列值的組合。

| 值 | 含義 |
| --- | --- |
| MANAGE\_DUPLICATES\_ADJACENT\_ONLY | 僅檢查相鄰兩行。這個旗標在文件已排序後才可用。 |
| MANAGE\_DUPLICATES\_BOOKMARK | 把重複行設為書籤。如果沒有指定該旗標，訊息會刪除重複行。 |
| MANAGE\_DUPLICATES\_IGNORE\_CASE | 忽略大小寫。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_CELLS | 刪除 CSV 文件中的重複行或將其設為書籤時，忽略所有空白儲存格。當指定多個欄時，指定欄中的所有儲存格必須為空以便忽略儲存格。支援 17.6 或之後的版本。 |
| MANAGE\_DUPLICATES\_IGNORE\_EMPTY\_LINES | 在刪除或設重複行為書籤時，忽略空白行。 |
| MANAGE\_DUPLICATES\_INCLUDE\_ALL | 刪除或把全部的重複行設為書籤。 |
| MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY | 當存在垂直選取或多重選取時，僅檢查選取的字串。此常數的名稱在 plugin.h 中拼寫為 "DUPLIDATES"。支援 19.0 或之後的版本。 |
| MANAGE\_DUPLICATES\_SELECTION\_ONLY | 僅檢查選取的部分。 |

`nFound`

該函式設定刪除或標為書籤的行的總數 (包括已標為書籤的行)。

`nNumOfColumns`

指定在 `anColumns` 欄位中指定的欄數。如果值為 0，會檢查整行。

`anColumns`

指定要檢查重複行的，從 0 開始索引的欄的陣列。如果 `nNumOfColumns` 參數為0，則此欄位可以為NULL。

`nNumOfColumnsToCombine`

指定在 `anColumnsToCombine` 欄位中指定的欄數。

`anColumnsToCombine`

指定要合併的，從 0 開始索引的欄的陣列。如果 `nNumOfColumnsToCombine` 欄位為 0，該欄位可以是 NULL。只有在 `nNumOfColumns` 大於 0 時才會合併欄；否則會忽略 `anColumnsToCombine`、`pszInsert`、`nCombineFlags` 和 `pszLocale`。

`pszInsert`

指定在合併 CSV 文件中垂直相鄰的重複儲存格時要插入的字串。如果不插入任何內容，請指定空字串。在 26.5.3 和更早的版本中，如果合併儲存格，則此欄位不能為 NULL；如果不合併，則必須為 NULL。

`nCombineFlags`

您可以指定以下值的組合。必須指定 SORT\_ENABLED 對字串進行排序，並與其他旗標結合以指定排序行為。必須指定 SORT\_DELETE\_DUPLICATE 才能刪除重複的字串。

| 值 | 含義 |
| --- | --- |
| NORM\_IGNORECASE | 忽略大小寫。 |
| NORM\_IGNOREKANATYPE | 平假名和片假名字元作為相同比較。 |
| NORM\_IGNORENONSPACE | 忽略非空格字元。 |
| NORM\_IGNORESYMBOLS | 忽略符號。 |
| NORM\_IGNOREWIDTH | 忽略半形和全形字元之間的差異。 |
| SORT\_ASCEND | 按升序排序。如果未指定此旗標，則按降序排序。 |
| SORT\_BINARY\_COMPARISON | 用忽略地區設定資訊的快速二進位排序算法進行排序。 |
| SORT\_DATE | 對日期和時間進行排序。 |
| SORT\_DELETE\_DUPLICATE | 刪除重複的字串。 |
| SORT\_DIGITSASNUMBERS | 即使按字母順序排序，數字也按數字大小進行排序 |
| SORT\_ENABLED | 對字串進行排序。 |
| SORT\_IGNORE\_PREFIX | 忽略開頭的非數字字元當使用從小到大排序或從大到小排序命令時。 |
| SORT\_IPV4 | 對 IPv4 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_IPV6 | 對 IPv6 位址進行排序。支援 18.9 或之後的版本。 |
| SORT\_LENGTH | 按字元數排序字串。 |
| SORT\_LENGTH\_VIEW | 全形字元被視為 2 個字元當使用按文字長度從短到長或從長到短命令排序時。 |
| SORT\_NUM | 對數字進行排序。 |
| SORT\_GROUP\_IDENTICAL | 當按出現次數排序時，群組相同的字串。一定要與 SORT\_OCCURRENCE 一起指定。支援 19.8 或之後的版本。 |
| SORT\_OCCURRENCE | 按出現次數排序。 |
| SORT\_RANDOM | 隨機排序。 |
| SORT\_REMOVE\_EMPTY | 刪除空字串。支援 20.0 或之後的版本。 |
| SORT\_REVERSE | 反向排序。支援 19.0 或之後的版本。 |
| SORT\_STABLE | 使用穩定排序。穩定排序可以維持記錄的相對順序。穩定排序的速度會較慢。 |
| SORT\_STRINGSORT | 標點符號被視為與符號相同。 |
| SORT\_TEXT | 對文字進行排序。 |
| SORT\_WORDS | 按字數排序字串。 |

`pszLocale`

指定排序的地區設定資訊。如果該值為空或被省略，將使用在自訂對話方塊中「排序」索引標籤上指定的地區設定資訊。

## 版本

支援 EmEditor Professional Version 16.4 或之後的版本。
