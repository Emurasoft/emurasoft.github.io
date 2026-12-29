# FIND\_REPLACE\_INFO

用於 [EE\_FIND\_REPLACE 訊息](../message/ee_find_replace) 中。

```cpp
typedef struct _FIND_REPLACE_INFO {
	UINT cbSize;
	UINT64 nFlags;
	LPCWSTR pszFind;
	LPCWSTR pszReplace;
	UINT64 nCount;
	UINT64 nMatchedLines;
} FIND_REPLACE_INFO;
```

## 成員

`cbSize`

\[in\] 這個資料結構的大小，以位元組為單位。在傳送 EE\_FIND\_REPLACE 訊息之前，把這個成員設為 sizeof( FIND\_REPLACE\_INFO )。

`nFlags`

\[in\] 指定一個下列值的組合。

| 值 | 含義 |
| --- | --- |
| FLAG\_FIND\_AROUND | 移動到文字的開始/結束處。 |
| FLAG\_FIND\_BOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| FLAG\_FIND\_BOOKMARK | 在有符合的字串的行上設定書籤。 |
| FLAG\_FIND\_CASE | 區分大小寫。 |
| FLAG\_FIND\_COUNT | 計算符合字串的出現次數。 |
| FLAG\_FIND\_COUNT\_FREQUENCY | 根據擷取結果建立一個常用字串表。必須與 FLAG\_FIND\_EXTRACT 合用，並且必須與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。必須啟用索引標籤。 |
| FLAG\_FIND\_EMBEDDED\_NL | 符合 CSV 文件中的內嵌新行，不符合其他新行。 |
| FLAG\_FIND\_EOL | 規則運算式 ‘$’ 可符合選取部分的結尾。 |
| FLAG\_FIND\_ESCAPE | 使用逸出序列。 |
| FLAG\_FIND\_EXTRACT | 把符合的行提取到一個新的文件中。 |
| FLAG\_FIND\_FILENAMES\_ONLY | 僅擷取檔案名稱。必須與 FLAG\_FIND\_EXTRACT 合用。不能與 FLAG\_FIND\_LINE\_ONLY 或 FLAG\_FIND\_MATCHED\_ONLY 合用。 |
| FLAG\_FIND\_LINE\_ONLY | 僅擷取包含搜尋字串的整行。此值與 FLAG\_FIND\_OUTPUT\_DISPLAY 相同。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_MATCHED\_ONLY | 僅擷取符合的字串。必須與 FLAG\_FIND\_EXTRACT 合用。 |
| FLAG\_FIND\_FUZZY | 使用模糊比對。 |
| FLAG\_FIND\_LOOKAROUND | 只在選區內進行規則運算式搜尋時用合樣判斷提示。 |
| FLAG\_FIND\_NEXT | 從游標處往下搜尋字串。如果沒有設定該旗標，則往上搜尋字串。 |
| FLAG\_FIND\_NO\_OVERLAP | 尋找下一個或上一個符合項時，排除重疊字串。 |
| FLAG\_FIND\_NO\_PROMPT | 禁止顯示對話方塊即使沒有找到任何字串。 |
| FLAG\_FIND\_NUMBER\_RANGE | 符合數字範圍。此旗標不能與FLAG\_FIND\_ESCAPE或FLAG\_FIND\_REG\_EXP組合使用。 |
| FLAG\_FIND\_ONLY\_WORD | 符合整個單字。 |
| FLAG\_FIND\_OPEN\_DOC | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| FLAG\_FIND\_OUTPUT | 將抽出結果顯示為匯出欄中的清單。必須與 FLAG\_FIND\_EXTRACT 結合使用。 |
| FLAG\_FIND\_REG\_EXP | 使用規則運算式。 |
| FLAG\_FIND\_REGEX\_BOOST | 把 Boost.Regex 作為規則運算式引擎。 |
| FLAG\_FIND\_REGEX\_ONIGMO | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| FLAG\_FIND\_REGEX\_ONIGMO\_PERL | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| FLAG\_FIND\_SAVE\_HISTORY | 為重複搜尋儲存搜尋過的字串。 |
| FLAG\_FIND\_SELECT\_ALL | 選取所有符合的字串。 |
| FLAG\_FIND\_SEPARATE\_CRLF | 區分 CR 和 LF 。 |
| FLAG\_FIND\_SEL\_ONLY | 僅搜尋選區。 |
| FLAG\_REPLACE\_ALL | 取代所有符合結果。 |
| FLAG\_REPLACE\_SEL\_ONLY | 當被用 FLAG\_REPLACE\_ALL 指定時，僅在選區中取代。 |

`pszFind`

\[in\] 指定要搜尋的字串。

`pszReplace`

\[in\] 指定要取代的字串。如果不取代的話，這個值必須是 NULL 。

`nCount`

\[out\] 當 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，返回出現的次數。此結構是批次中的一個項目時，不會設定此欄位。請參閱 [BATCH\_INFO](batch_info) 或 [BATCH\_GREP\_INFO](batch_grep_info) 結構的 `nTotalCount`。

`nMatchedLines`

\[out\] 當 nFlags 包含 FLAG\_FIND\_COUNT、FLAG\_FIND\_BOOKMARK、FLAG\_FIND\_SELECT\_ALL、FLAG\_FIND\_EXTRACT 或 FLAG\_REPLACE\_ALL 時，返回符合的行數。此結構是批次中的一個項目時，不會設定此欄位。請參閱 [BATCH\_INFO](batch_info) 或 [BATCH\_GREP\_INFO](batch_grep_info) 結構的 `nTotalCount`。

## 版本

支援 Version 15.7 或之後的版本。
