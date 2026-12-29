# BATCH\_INFO

用於 [EE\_FIND\_REPLACE 訊息](../message/ee_find_replace)。

```cpp
typedef struct _BATCH_INFO {
	UINT cbSize;
	UINT nBatchCount;
	UINT64 nBatchFlags;
	UINT64 nTotalCount;
} BATCH_INFO;
```

## 欄位

`cbSize`

指定 sizeof( BATCH\_INFO )。

`nBatchCount`

指定在 `lParam` 參數中指定的 FIND\_REPLACE\_INFO 結構的數量。如果第一個結構的 `pszReplace` 為 NULL，則只會搜尋字串。否則會取代字串，並且必須在 `nBatchFlags` 中指定 FLAG\_REPLACE\_ALL。如果其他結構的 `pszReplace` 為 NULL，則該字串會被取代為空字串。在任何結構中，`pszFind` 都不能是 NULL。

`nBatchFlags`

\[in\] 指定一個以下值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移動到文字的開始/結束處。 |
| FLAG\_FIND\_BOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| FLAG\_FIND\_BOOKMARK | 在有符合的字串的行上設定書籤。 |
| FLAG\_FIND\_COUNT | 計算符合字串的出現次數。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根據擷取結果建立一個常用字串表。必須與 FLAG\_FIND\_EXTRACT 合用，並且必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必須啟用索引標籤。 |
| FLAG\_FIND\_EMBEDDED\_NL | 符合 CSV 文件中的嵌入式換行符，不符合其他換行符。 |
| FLAG\_FIND\_EOL | 規則運算式 ‘$’ 可符合選取部分的末尾。 |
| FLAG\_FIND\_EXTRACT | 把符合的行擷取到一個新的文件中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅擷取檔案名稱。必須與 FLAG\_FIND\_EXTRACT 合用。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 僅擷取包含搜尋字串的整行。此值與 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅擷取符合的字串。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。支援 22.0 或之後的版本。 |
| FLAG\_FIND\_LOOKAROUND | 只在選取範圍內進行規則運算式搜尋時用合樣判斷提示。 |
| FLAG\_FIND\_MULTI | 執行 **多項尋找/取代全部**。如果未指定，則執行 **批次尋找/取代全部**。支援 21.7 或之後的版本。 |
| FLAG\_FIND\_NEXT | 從游標處往下搜尋字串。如果沒有設定該旗標，則往上搜尋字串。 |
| FLAG\_FIND\_NO\_PROMPT | 即使沒有找到任何字串，也不顯示對話方塊。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| FLAG\_FIND\_OUTPUT | 將擷取結果顯示為輸出列中的清單。必須與 FLAG\_FIND\_EXTRACT 結合使用。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。支援 24.4 或之後的版本。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 僅搜尋選取範圍。 |
| FLAG\_FIND\_SELECT\_ALL | 選取所有符合的字串。 |
| FLAG\_REPLACE\_ALL | 取代所有符合結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當被用 FLAG\_REPLACE\_ALL 指定時，僅在選取範圍中取代。 |

`nTotalCount`

\[out\] 當 nBatchFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，返回出現的總次數。

## 版本

支援 Version 19.9 或之後的版本。
