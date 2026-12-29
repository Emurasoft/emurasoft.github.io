# JOIN\_INFO

用於 [EE\_JOIN](../message/ee_join) 訊息。

```cpp
typedef struct _JOIN_INFO {
	UINT cbSize;
	UINT flags;
	LPCWSTR pszDocument1;
	LPCWSTR pszDocument2;
	LPCWSTR pszColumn1;
	LPCWSTR pszColumn2;
	LPCWSTR pszSelect;
	UINT iDocument3;
	int nLimit;
	LPCWSTR pszSeparator;
} JOIN_INFO;
```

## 欄位

`cbSize`

指定這個結構的大小，sizeof( JOIN\_INFO )。也接受 JOIN\_INFO\_V1\_SIZE，此時不使用 `nLimit` 和 `pszSeparator` 欄位。

`flags`

從如下值中指定一個組合。

| 值 | 含義 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 第一個文件中指定的索引鍵資料欄包含一個唯一索引鍵。 |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 第二個文件中指定的索引鍵資料欄包含一個唯一索引鍵。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 第一個文件中的所有資料列都會被包括在輸出中。輸出文件將包含空的資料格如果第一個文件中的行沒有符合的結果。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 第二個文件中的所有資料列都會被包括在輸出中。輸出文件將包含空的資料格如果第二個文件中的行沒有符合的結果。 |
| JOIN\_FLAG\_MATCH\_CASE | 大小寫符合。 |
| JOIN\_FLAG\_SIMPLE\_JOIN | 合併兩個文件而不比較索引鍵。如果指定了此旗標，則會忽略 `pszColumn1` 和 `pszColumn2` 參數。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 忽略第一個文件中的標題，以便將第一個文件中的標題保留在合併的文件中。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 忽略第二個文件中的標題。 |
| JOIN\_FLAG\_CONTAIN | Key1 包含 Key2。 |
| JOIN\_FLAG\_START\_WITH | Key1 以 Key2 開始。 |
| JOIN\_FLAG\_END\_WITH | Key1 以 Key2 結尾。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 兩個分割的字串都符合。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 符合分割的 Key2。 |
| JOIN\_FLAG\_FUZZY | 使用模糊比對。 此旗標不能與 JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 結合使用。此旗標會使過程變慢。 |
| JOIN\_FLAG\_SWAP | Key1 和 Key2 互換，如果還指定了 JOIN\_FLAG\_CONTAIN，JOIN\_FLAG\_START\_WITH，JOIN\_FLAG\_END\_WITH，或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE。 |

`pszDocument1`

指定字串來識別第一個文件。這個值可以是檔案名，檔案名以及路徑，或一個冒號 (:) 後跟目前的群組中指定文件的索引號。例如，"filename.csv"，"C:\\data\\filename.csv" (如果是 JavaScript，"C:\\\data\\\filename.csv")，或 ":2"。

`pszDocument2`

指定字串來識別第二個文件。這個值的格式與 pszDocument1 格式相同。

`pszColumn1`

指定字串來識別第一個文件的索引鍵資料欄。這個值可以是指定欄的第一行或一個冒號 (:) 後跟指定欄的索引號。例如，"first\_name" 或 ":5"。

`pszColumn2`

指定字串來識別第二個文件的索引鍵資料欄。這個值的格式與 pszColumn1 格式相同。

`pszSelect`

指定字串來選擇要包括在輸出文件中的欄。例如，"file1.csv>column1,file2.csv>column2"。

`iDocument3`

當函式返回時，這個欄位會被填入輸出文件的索引，從零開始。

`nLimit`

指定每個儲存格的最大分割數。如果指定 0，則不限制分割數。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否則忽略此欄位。

`pszSeparator`

指定一個字串作為分割儲存格時的分隔符。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否則忽略此欄位。

## 版本

支援 EmEditor 14.8 或之後的版本。
