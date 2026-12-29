# BATCH\_GREP\_INFO

用於 [Editor\_BatchFindInFiles](../macro/editor_batchfindinfiles) 和
[Editor\_BatchReplaceInFiles](../macro/editor_batchreplaceinfiles) 內嵌函式 ( [EE\_FIND\_IN\_FILESW](../message/ee_find_in_filesw) 和 [EE\_REPLACE\_IN\_FILESW 訊息](../message/ee_replace_in_filesw)) 。

```cpp
typedef struct _BATCH_GREP_INFO {
	UINT cbSize; // sizeof( BATCH_GREP_INFO )
	UINT nBatchCount;
	UINT64 nBatchFlags;
	UINT64 nTotalCount;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
	UINT nCP;
	UINT nLimit;
	HRESULT hr;
} BATCH_GREP_INFO;
```

## 欄位

`cbSize`

指定 sizeof( BATCH\_GREP\_INFO )。

`nBatchCount`

指定在 `lParam` 參數中指定的 FIND\_REPLACE\_INFO 結構的數量。

`nBatchFlags`

指定一個以下值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根據結果建立一個常用字串表。必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。如果與 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 合用，則會忽略。 |
| FLAG\_FIND\_IGNORE\_BINARY | 忽略二進位檔案。 |
| FLAG\_FIND\_IGNORE\_FILES | 忽略由 `pszFilesToIgnore` 指定的檔案或資料夾。 |
| FLAG\_FIND\_RECURSIVE | 在指定路徑的子資料夾中搜尋。 |
| FLAG\_FIND\_REGEX\_BOOST | 使用 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 使用 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_OPEN\_DIRECT | 直接開啟包含指定字串的文件。不能與 FLAG\_FIND\_OPEN\_FILTER 或 FLAG\_FIND\_OUTPUT 合用。 |
| FLAG\_FIND\_OPEN\_FILTER | 直接開啟包含指定字串的文件，並將指定字串設為篩選。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OUTPUT 合用。 |
| FLAG\_FIND\_OUTPUT | 在輸出列中以清單形式顯示「多檔尋找」結果。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 合用。 |
| FLAG\_FIND\_OUTPUT\_ENCODING | 將編碼名稱附加到檔案名。 |
| FLAG\_FIND\_MULTI | 在多個檔案中執行 **多項尋找/取代**。如果未指定，則執行 **批次多檔尋找/取代**。取代時，此旗標必須與 FLAG\_REPLACE\_KEEP\_OPEN 合用，而且必須啟用索引標籤。支援 21.7 或之後的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區別處理 CR 和 LF。 |
| FLAG\_FIND\_SHOW\_IGNORED | 在結果中顯示被忽略的檔案。 |
| FLAG\_REPLACE\_BACKUP | 儲存備份。不能與 FLAG\_REPLACE\_KEEP\_OPEN 合用。 |
| FLAG\_REPLACE\_KEEP\_OPEN | 保持修改的檔案為開啟狀態。不能與 FLAG\_REPLACE\_BACKUP 合用。 |

此外，您可以指定以下值之一。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 搜尋結果將顯示檔案名和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 搜尋結果將顯示檔案名，行號和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 搜尋結果僅顯示檔案名，而包含搜尋字串的整行將不顯示為結果。 |
| FLAG\_FIND\_LINE\_ONLY | 搜尋結果僅顯示包含搜尋字串的整行。 |
| FLAG\_FIND\_MATCHED\_ONLY | 搜尋結果僅顯示符合的字串。 |
| FLAG\_FIND\_TRUNCATE | 搜尋結果將顯示檔案名、行號與符合的行。過長的行將被截斷。支援 25.4 或之後的版本。 |

`nTotalCount`

返回時，此欄位將接收所有搜尋的檔案中符合字串出現的總數。如果不用於取代檔案，則返回值為所有搜尋的檔案中包含符合字串的行總數。如果發生錯誤，此欄位不會變更。

`pszPath`

指定要搜尋的路徑。它可以包括萬用字元，例如 \* 和 ?。

`pszBackupPath`

當多檔取代時，如果 `nBatchFlags` 包括 FLAG\_REPLACE\_BACKUP，則指定備份資料夾。

`pszFilesToIgnore`

如果 `nBatchFlags` 包括 FLAG\_FIND\_IGNORE\_FILES，則指定要忽略的檔案或資料夾名稱。它可以包括萬用字元，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來隔開檔案。

`nCP`

指定用於開啟檔案的字碼頁。如果此值為 0，則使用每個檔案的組態中指定的編碼。

| 值 | 含義 |
| --- | --- |
| CODEPAGE\_ANSI | 標準 ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 日文 Shift JIS |
| CODEPAGE\_JIS | 日文 JIS |
| CODEPAGE\_EUC | 日文 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 偵測日文 Shift JIS 和 JIS。 |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 偵測日文 Shift JIS、JIS 和 EUC。 |
| 其他 | 系統上可用的任何字碼頁。 |
| CODEPAGE\_DETECT\_UNICODE | 檢測 Unicode。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_UTF8 | 檢測 UTF-8。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_CHARSET | 檢測 HTML/XML Charset。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_ALL | 檢測所有字碼頁。能與另一個值進行組合。 |

`nLimit`

當符合數達到此數字時，EmEditor 將停止搜尋檔案。 如果指定 0，則 EmEditor 不會停止搜尋檔案。

`hr`

此欄位將由結果值填充，其中負值表示錯誤。錯誤值包括以下值。

| 值 | 含義 |
| --- | --- |
| E\_WRONG\_NUM\_FORMAT | 檢測到數字/IP 位址範圍的格式不正確。 |
| E\_REGEX\_UNKNOWN | 規則運算式引擎中發生未知錯誤。 |
| E\_ABORT | 使用者中止了搜尋。 |
| E\_INVALIDARG | 無法使用備份資料夾。 |

## 版本

支援 EmEditor Professional 20.0 或之後的版本。`hr` 欄位是在 20.6 中新增的。
