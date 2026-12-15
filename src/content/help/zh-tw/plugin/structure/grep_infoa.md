# GREP\_INFOA

用於 [Editor\_FindInFilesA 巨集](../macro/editor_findinfilesa)，
[Editor\_ReplaceInFilesA 內嵌函式](../macro/editor_replaceinfilesa) ( [EE\_FIND\_IN\_FILESA 消息](../message/ee_find_in_filesa)， [EE\_REPLACE\_IN\_FILESA 消息](../message/ee_replace_in_filesa) s) 中。

```cpp
typedef struct _GREP_INFOA {
	size_t cbSize;
	UINT nCP;
	UINT nFlags;
	LPCSTR pszFind;
	LPCSTR pszReplace;
	LPCSTR pszPath;
	LPCSTR pszBackupPath;
	LPCSTR pszFilesToIgnore;
} GREP_INFOA;
```

## 欄位

`cbSize`

指定 sizeof(GREP\_INFOA)。

`nCP`

按檔案被打開的方式指定一個代碼頁。

|     |     |
| --- | --- |
| CODEPAGE\_ANSI | 標準 ANSI |
| CODEPAGE\_UNICODE | Unicode little endian |
| CODEPAGE\_UNICODE\_BIGENDIAN | Unicode big endian |
| CODEPAGE\_UTF8 | UTF-8 |
| CODEPAGE\_UTF7 | UTF-7 |
| CODEPAGE\_932 | 日文 Shift JIS |
| CODEPAGE\_JIS | 日文 JIS |
| CODEPAGE\_EUC | 日文 EUC |
| CODEPAGE\_AUTO\_SJIS\_JIS | 從日文 Shift JIS 和 JIS 轉換。 |
| CODEPAGE\_AUTO\_SJIS\_JIS\_EUC | 從日文 Shift JIS、JIS、EUC 轉換。 |
| Others | 您能通過系統使用的所有代碼頁。 |
| CODEPAGE\_DETECT\_UNICODE | 偵測 Unicode。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_UTF8 | 偵測 UTF-8。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_CHARSET | 偵測 HTML/XML Charset。能與另一個值進行組合。 |
| CODEPAGE\_DETECT\_ALL | 偵測所有代碼頁。能與另一個值進行組合。 |

`nFlags`

指定一個下列值得組合。

|     |     |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_ESCAPE | 使用轉義序列。不能與 FLAG\_FIND\_REG\_EXP 聯用。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅顯示檔案名稱，不會將包含搜尋字串的整行顯示為結果。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 聯用。 |
| FLAG\_FIND\_IGNORE\_FILES | 忽略用 `pszFilesToIgnore` 指定的檔案或資料夾。 |
| FLAG\_FIND\_LINE\_ONLY | 僅將包含搜尋字串的整行顯示為結果。不能與 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 聯用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅將符合的字串顯示為結果。不能與 FLAG\_FIND\_FILENAMES\_ONLY 或 FLAG\_FIND\_LINE\_ONLY 聯用。 |
| FLAG\_FIND\_ONLY\_WORD | 匹配整個單詞。 |
| FLAG\_FIND\_RECURSIVE | 在指定路徑的子資料夾中搜尋。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。不能與 FLAG\_FIND\_ESCAPE 聯用。 |
| FLAG\_FIND\_OPEN\_DIRECT | 直接打開包含指定字串的文檔。不能與 FLAG\_FIND\_OPEN\_FILTER 或 FLAG\_FIND\_OUTPUT 聯用。 |
| FLAG\_FIND\_OPEN\_FILTER | 直接打開包含指定字串的文檔，並將指定字串設為篩選。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OUTPUT 聯用。 |
| FLAG\_FIND\_OUTPUT | 在輸出列中以清單顯示多檔尋找的結果。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 聯用。 |
| FLAG\_REPLACE\_BACKUP | 保存備份。不能與 FLAG\_REPLACE\_KEEP\_OPEN 聯用。 |
| FLAG\_REPLACE\_KEEP\_OPEN | 保持修改過的檔案開啟。不能與 FLAG\_REPLACE\_BACKUP 聯用。 |

`pszFind`

指定一個要搜尋的字符串。

`pszReplace`

當多檔取代時，指定一個要用來替換的字符串。

`pszPath`

指定搜尋路徑。它可以包括通配符，例如 \\* 和 ?。

`pszBackupPath`

當多檔取代時，指定備份資料夾，如果 `nFlags`
包括 FLAG\_REPLACE\_BACKUP。

`pszFilesToIgnore`

如果 `nFlags` 包括 FLAG\_FIND\_IGNORE\_FILES，指定要忽略的檔案或資料夾名稱。它能包括通配符，例如 \* 和 ?。要指定多個檔案，用分號 (;) 來區分它們。

## 支持版本

支持 EmEditor 4.02 或之後的版本。
