# GREP\_INFOW

用於 [Editor\_FindInFilesW 內嵌函式](../macro/editor_findinfilesw)，
[Editor\_ReplaceInFilesW 內嵌函式](../macro/editor_replaceinfilesw) ( [EE\_FIND\_IN\_FILESW 訊息](../message/ee_find_in_filesw)， [EE\_REPLACE\_IN\_FILESW 訊息](../message/ee_replace_in_filesw))。此結構已過時。新的外掛程式應使用 [GREP\_INFO\_EX 結構](grep_info_ex)。

```cpp
typedef struct _GREP_INFOW {
	size_t cbSize;
	UINT nCP;
	UINT nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
} GREP_INFOW;
```

## 欄位

`cbSize`

指定 sizeof(GREP\_INFOW)。

`nCP`

按檔案被開啟的方式指定一個字碼頁。如果此值為 0，則使用每個檔案的組態中指定的編碼。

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
| CODEPAGE\_DETECT\_UNICODE | 偵測 Unicode。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_UTF8 | 偵測 UTF-8。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_CHARSET | 偵測 HTML/XML Charset。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_ALL | 偵測所有字碼頁。能與另一個值進行組合。 |

`nFlags`

指定一個下列值的組合:

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。不能與 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅顯示檔案名稱，不會將包含搜尋字串的整行顯示為結果。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_IGNORE\_FILES | 忽略用 `pszFilesToIgnore` 指定的檔案或資料夾。 |
| FLAG\_FIND\_LINE\_ONLY | 僅將包含搜尋字串的整行顯示為結果。不能與 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅將符合的字串顯示為結果。不能與 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_LINE\_ONLY 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_RECURSIVE | 在指定路徑的子資料夾中搜尋。 |
| FLAG\_FIND\_SAVE\_HISTORY | 將搜尋的字串儲存到記錄中。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。不能與 FLAG\_FIND\_ESCAPE 合用。 |
| FLAG\_FIND\_OPEN\_DIRECT | 直接開啟包含指定字串的文件。不能與 FLAG\_FIND\_OPEN\_FILTER 或 FLAG\_FIND\_OUTPUT 合用。 |
| FLAG\_FIND\_OPEN\_FILTER | 直接開啟包含指定字串的文件，並將指定字串設為篩選。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OUTPUT 合用。 |
| FLAG\_FIND\_OUTPUT | 在輸出列中以清單顯示多檔尋找的結果。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 合用。 |
| FLAG\_REPLACE\_BACKUP | 儲存備份。不能與 FLAG\_REPLACE\_KEEP\_OPEN 合用。 |
| FLAG\_REPLACE\_KEEP\_OPEN | 保持修改過的檔案開啟。不能與 FLAG\_REPLACE\_BACKUP 合用。 |
| FLAG\_FIND\_IGNORE\_BINARY | 忽略二進位檔案。 |
| FLAG\_FIND\_SHOW\_IGNORED | 在結果中顯示被忽略的檔案。 |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 搜尋結果將顯示檔案名和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 搜尋結果將顯示檔案名、行號和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_TRUNCATE | 搜尋結果將顯示檔案名、行號與符合的行。過長的行將被截斷。支援 25.4 或之後的版本。 |

`pszFind`

指定一個要搜尋的字串。

`pszReplace`

當多檔取代時，指定一個要用來取代的字串。

`pszPath`

指定搜尋路徑。它可以包括萬用字元，例如 \* 和 ?。

`pszBackupPath`

當多檔取代時，指定備份資料夾，如果 `nFlags`
包括 FLAG\_REPLACE\_BACKUP。

`pszFilesToIgnore`

如果 `nFlags` 包括 FLAG\_FIND\_IGNORE\_FILES，指定要忽略的檔案或資料夾名稱。它能包括萬用字元，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來區分它們。

## 支援版本

支援 EmEditor 4.02 或之後的版本。
