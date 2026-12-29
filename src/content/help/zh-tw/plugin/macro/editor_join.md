# Editor\_Join

按指定索引鍵資料欄,用一個與 JOIN 操作類似的方法合併兩個 CSV 文件,並建立一個新文件。您可以用該內嵌函式或直接傳送 [EE\_JOIN](../message/ee_join) 訊息。

```cpp
int Editor_Join( HWND hwnd, UINT nFlags, LPCWSTR pszDocument1, LPCWSTR pszColumn1, LPCWSTR pszDocument2, LPCWSTR pszColumn2, LPCWSTR pszSelect, LPCWSTR pszSeparator, int nLimit, int* piDocument3 );
```

## 參數

`hwnd`

指定 EmEditor 檢視或框架的視窗控制代碼。

`nFlags`

您能指定下列值的一個組合。

| 值 | 含義 |
| --- | --- |
| JOIN\_FLAG\_UNIQUE\_KEY\_1 | 第一個文件中指定的索引鍵資料欄包含一個唯一索引鍵。 |
| JOIN\_FLAG\_UNIQUE\_KEY\_2 | 第二個文件中指定的索引鍵資料欄包含一個唯一索引鍵。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_1 | 第一個文件中的所有行都會被包括在輸出中。如果第一個文件中的行沒有符合的結果，輸出文件將包含空的儲存格。 |
| JOIN\_FLAG\_INCLUDE\_ALL\_2 | 第二個文件中的所有行都會被包括在輸出中。如果第二個文件中的行沒有符合的結果，輸出文件將包含空的儲存格。 |
| JOIN\_FLAG\_MATCH\_CASE | 大小寫符合。 |
| JOIN\_FLAG\_SIMPLE\_JOIN | 合併兩個文件而不比較索引鍵。如果指定了此旗標，則會忽略 `pszColumn1` 和 `pszColumn2` 參數。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_1 | 忽略第一個文件中的標題，以便將第一個文件中的標題保留在合併的文件中。 |
| JOIN\_FLAG\_IGNORE\_HEADINGS\_2 | 忽略第二個文件中的標題。 |
| JOIN\_FLAG\_CONTAIN | Key1 包含 Key2。支援 20.0 或之後的版本。 |
| JOIN\_FLAG\_START\_WITH | Key1 以 Key2 開始。支援 20.0 或之後的版本。 |
| JOIN\_FLAG\_END\_WITH | Key1 以 Key2 結尾。支援 20.0 或之後的版本。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_BOTH | 兩個分割的字串都符合。支援 20.0 或之後的版本。 |
| JOIN\_FLAG\_MATCH\_SPLIT\_ONE | Key1 符合分割的 Key2。支援 20.0 或之後的版本。 |
| JOIN\_FLAG\_FUZZY | 使用模糊比對。 此旗標不能與 JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 結合使用。此旗標會使過程變慢。支援 22.0 或之後的版本。 |
| JOIN\_FLAG\_SWAP | Key1 和 Key2 互換，如果還指定了 JOIN\_FLAG\_CONTAIN，JOIN\_FLAG\_START\_WITH，JOIN\_FLAG\_END\_WITH，或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE。此時，以 \_1 結尾的旗標會套用到第二個文件，以 \_2 結尾的旗標會套用到第一個文件。支援 20.0 或之後的版本。 |

JOIN\_FLAG\_SIMPLE\_JOIN、JOIN\_FLAG\_CONTAIN、JOIN\_FLAG\_START\_WITH、JOIN\_FLAG\_END\_WITH、JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 和 JOIN\_FLAG\_MATCH\_SPLIT\_ONE 不能互相組合。如果沒有指定其中任何一個，則整個索引鍵必須相符合。

`pszDocument1`

指定用於標識第一個文件的字串。該值可以是檔案名，帶完整路徑的檔案名或一個冒號 (:) 後跟目前群組中的文件索引（從 1 開始）。例如，"filename.csv"，"C:\\data\\filename.csv"，或 ":2"。如果此值為空字串，則使用使用中的文件。

`pszColumn1`

指定字串來識別第一個文件的索引鍵資料欄。這個值可以是指定欄的第一行或一個冒號 (:) 後跟指定欄的索引號（從 1 開始）。例如，"first\_name" 或 ":5"。

`pszDocument2`

指定字串來識別第二個文件。這個值的格式與 pszDocument1 格式相同。

`pszColumn2`

指定字串來識別第二個文件的索引鍵資料欄。這個值的格式與 pszColumn1 格式相同。

`pszSelect`

指定字串來選擇要包括在輸出文件中的欄。例如，"file1.csv>column1,file2.csv>column2"。若要與前一欄串連，請使用 '+' 代替 ','；若要使用第一個非空值，請使用 '\|'。也可以用冒號 (:) 加上從 1 開始的索引來指定欄，或指定範圍，例如 ":1>:2" 或 "file1.csv>1-3"。如果此值為空字串，則會包括兩個文件的所有欄。不能指定 NULL。

`pszSeparator`

指定分割儲存格時作為分隔符號的字串。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否則會忽略此參數。

`nLimit`

指定每個儲存格的最大分割數。如果指定 0，則不限制分割數。除非指定了 JOIN\_FLAG\_MATCH\_SPLIT\_BOTH 或 JOIN\_FLAG\_MATCH\_SPLIT\_ONE，否則會忽略此參數。

`piDocument3`

當函式返回時，這個欄位會被填入輸出文件的索引，從零開始。如果這個值為 NULL，這個欄位會被忽略。

## 返回值

返回值是新文件的行數。如果發生錯誤，返回值為負數，而且返回值是下列值之一:

| 值 | 含義 |
| --- | --- |
| E\_DOCUMENT\_1\_NOT\_FOUND | 無法找到第一個文件。 |
| E\_DOCUMENT\_2\_NOT\_FOUND | 無法找到第二個文件。 |
| E\_COLUMN\_1\_NOT\_FOUND | 無法找到第一欄。 |
| E\_COLUMN\_2\_NOT\_FOUND | 無法找到第二欄。 |
| E\_SELECT\_SYNTAX | Select 字串中有語法錯誤。 |
| E\_SELECT\_DOCUMENT\_NOT\_FOUND | 找不到 Select 字串中指定的文件。 |
| E\_SELECT\_COLUMN\_NOT\_FOUND | 找不到 Select 字串中指定的欄。 |
| E\_DIFFERENT\_CSV\_MODE | 不同的 CSV 模式。 |
| E\_NOT\_MDI | 必須啟用 Tab。 |
| E\_FILTER\_NOT\_SUPPORTED | 其中一個文件已套用篩選。 |
| E\_INVALIDARG | 旗標的組合無效。 |
| E\_WRITE\_TEMP\_FILE | 臨時檔案寫入錯誤。 |
| E\_ABORT | 被使用者中止。 |
| E\_FAIL | 未指定的錯誤。 |

## 範例

以下範例會依第一欄合併視窗的前兩個文件。必須啟用索引標籤。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	int iDocument3 = 0;
	const int nLines = Editor_Join( hwndView, DEF_JOIN_FLAG | JOIN_FLAG_INCLUDE_ALL_1, L":1", L":1", L":2", L":1", L":1>:1,:1>:2,:2>:2", L"", 0, &iDocument3 );
	WCHAR sz[80];
	swprintf_s( sz, L"Result: %d", nLines );
	Editor_SetStatusW( hwndView, sz );
}
```

此程式碼用於取代[您的第一個外掛程式 (教學)](../tutorial/first_plugin)的 `MyPlugin.cpp` 中的同名函式。

## 支援版本

支援 EmEditor 14.8 或之後的版本。
