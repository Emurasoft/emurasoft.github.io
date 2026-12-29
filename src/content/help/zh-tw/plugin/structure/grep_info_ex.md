# GREP\_INFO\_EX

用於 [Editor\_FindInFiles 內嵌函式](../macro/editor_findinfiles)，
[Editor\_ReplaceInFiles 內嵌函式](../macro/editor_replaceinfiles) ( [EE\_FIND\_IN\_FILESW 訊息](../message/ee_find_in_filesw)， [EE\_REPLACE\_IN\_FILESW 訊息](../message/ee_replace_in_filesw)) 中。

```cpp
typedef struct _GREP_INFO_EX {
	size_t cbSize;
	UINT nCP;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	LPCWSTR pszPath;
	LPCWSTR pszBackupPath;
	LPCWSTR pszFilesToIgnore;
	UINT nLimit;
	UINT64 nTotalCount;
	HRESULT hr;
} GREP_INFO_EX;
```

## 欄位

`cbSize`

指定 sizeof(GREP\_INFO\_EX)。

`nCP`

指定開啟一個檔案的字碼頁。如果此值為 0，則使用每個檔案的組態中指定的編碼。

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
| CODEPAGE\_DETECT\_UNICODE | 偵測 Unicode。可以與另一個值合併使用。 |
| CODEPAGE\_DETECT\_UTF8 | 偵測 UTF-8。 可以與另一個值合併使用。 |
| CODEPAGE\_DETECT\_CHARSET | 偵測 HTML/XML 字元集。可以與另一個值合併使用。 |
| CODEPAGE\_DETECT\_ALL | 偵測所有字碼頁。可以與其他值合併使用。 |

`nFlags`

指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 從尋找結果中建立常用字串清單。必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合併使用。如果與 FLAG\_FIND\_OUTPUT、FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 合用，則會忽略。支援 19.5 或之後的版本。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。不能與 FLAG\_FIND\_REG\_EXP 合併使用。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_IGNORE\_BINARY | 忽略二進位檔案。 |
| FLAG\_FIND\_IGNORE\_FILES | 忽略被 `pszFilesToIgnore` 指定的檔案或資料夾。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與 FLAG\_FIND\_ESCAPE 或 FLAG\_FIND\_REG\_EXP 合用。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_RECURSIVE | 在指定路徑的子資料夾中搜尋。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。不能與 FLAG\_FIND\_ESCAPE 合併使用。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_OPEN\_DIRECT | 直接開啟包含指定字串的文件。不能與 FLAG\_FIND\_OPEN\_FILTER 或 FLAG\_FIND\_OUTPUT 合併使用。 |
| FLAG\_FIND\_OPEN\_FILTER | 直接開啟包含指定字串的文件，並且把指定字串設為篩選器。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OUTPUT 合併使用。 |
| FLAG\_FIND\_OUTPUT | 在輸出列清單中顯示多檔尋找搜尋結果。不能與 FLAG\_FIND\_OPEN\_DIRECT 或 FLAG\_FIND\_OPEN\_FILTER 合併使用。 |
| FLAG\_FIND\_OUTPUT\_ENCODING | 將編碼名稱附加到檔案名。支援 19.8 或之後的版本。 |
| FLAG\_FIND\_SAVE\_HISTORY | 將搜尋過的字串儲存到歷史記錄中。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF。 |
| FLAG\_FIND\_SHOW\_IGNORED | 在結果中顯示被忽略的檔案。 |
| FLAG\_REPLACE\_BACKUP | 儲存備份。不能與 FLAG\_REPLACE\_KEEP\_OPEN 合併使用。 |
| FLAG\_REPLACE\_KEEP\_OPEN | 讓修改過的檔案保持開啟。不能與 FLAG\_REPLACE\_BACKUP 合併使用。 |

此外，您可以指定以下值之一。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_FILE\_AND\_MATCHED | 搜尋結果將顯示檔案名和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_FILE\_LINE\_AND\_MATCHED | 搜尋結果將顯示檔案名，行號和符合的字串。支援 20.4 或之後的版本。 |
| FLAG\_FIND\_TRUNCATE | 搜尋結果將顯示檔案名、行號與符合的行。過長的行將被截斷。支援 25.4 或之後的版本。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 搜尋結果僅顯示檔案名，而包含搜尋字串的整行將不顯示為結果。 |
| FLAG\_FIND\_LINE\_ONLY | 搜尋結果僅顯示包含搜尋字串的整行。 |
| FLAG\_FIND\_MATCHED\_ONLY | 搜尋結果僅顯示符合的字串。 |

`pszFind`

指定要搜尋的字串。

`pszReplace`

當在多個檔案中取代時，指定要取代成的字串。

`pszPath`

指定要搜尋的路徑。它能包括萬用字元例如 \* 和 ?。

`pszBackupPath`

當在多個檔案中取代時，如果 `nFlags` 包含 FLAG\_REPLACE\_BACKUP，則指定備份資料夾。

`pszFilesToIgnore`

如果 `nFlags` 包含 FLAG\_FIND\_IGNORE\_FILES，指定要忽略的檔案或資料夾名稱。它能包括萬用字元，例如 \* 和 ?。要指定多個檔案，請用分號來分隔檔案。

`nLimit`

當符合數達到此數字時，EmEditor 停止搜尋檔案。 如果指定 0，則 EmEditor 不會停止搜尋檔案。

`nTotalCount`

返回時，此欄位將接收所有搜尋的檔案中符合字串出現的總數。如果不用於取代檔案，則返回值為所有搜尋的檔案中包含符合字串的行總數。如果發生錯誤，此欄位不會變更。

`hr`

此欄位將由結果值填充，其中負值表示錯誤。錯誤值包括以下值。

| 值 | 含義 |
| --- | --- |
| E\_WRONG\_NUM\_FORMAT | 檢測到數字/IP 位址範圍的格式不正確。 |
| E\_REGEX\_UNKNOWN | 規則運算式引擎中發生未知錯誤。 |
| E\_ABORT | 使用者中止了搜尋。 |
| E\_INVALIDARG | 無法使用備份資料夾。 |

## 版本

支援 EmEditor Professional 15.7 或之後的版本。`nLimit` 欄位是在 18.1 中新增的，`nTotalCount` 欄位是在 20.0 中新增的，`hr` 欄位是在 20.6 中新增的。
