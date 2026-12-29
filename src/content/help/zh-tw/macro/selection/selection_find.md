# Find 方法 (Selection 物件)

搜尋指定的字串。

### \[JavaScript\]

```javascript
nFound = document.selection.Find( strFind, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Find( strFind, nFlags[, nExFlags] )
```

## 參數

`strFind`

指定一個要搜尋的字串。如果指定 eeExFindNumberRange，此字串是以區間表示的數字範圍。

`nFlags`

指定一個下列值的組合:

|     |     |
| --- | --- |
| eeFindAround | 當達到文件末尾時，移動到文件的開始位置處。 |
| eeFindBookmark | 在有符合的字串的行上設定書籤。 |
| eeFindCount | 計算符合字串的出現次數。 |
| eeFindExtract | 把符合的行擷取到一個新文件中。可以與 eeFindFileAndLine，eeFindFileNamesOnly，eeFindLineOnly，或 eeFindMatchedOnly 合用。如果沒有與這些旗標合用，會假定 eeFindLineOnly。 |
| eeFindFileAndLine | 在搜尋結果中顯示檔案名，行號，以及包含搜尋字串的行。一定要與 eeFindExtract 合用。不能與 eeFindFileNamesOnly，eeFindLineOnly 或 eeFindMatchedOnly 合用。 |
| eeFindFileNamesOnly | 僅在搜尋結果中顯示檔案名，包含搜尋字串的行不會被顯示。一定要與 eeFindExtract 合用。不能與 eeFindFileAndLine，eeFindLineOnly 或 eeFindMatchedOnly 合用。 |
| eeFindLineOnly | 僅在搜尋結果中顯示包含搜尋字串的行。一定要與 eeFindExtract 合用。不能與 eeFindFileAndLine，eeFindMatchedOnly 或 eeFindFileNamesOnly 合用。 |
| eeFindMatchedOnly | 僅在搜尋結果中顯示符合的字串。一定要與 eeFindExtract 合用。不能與 eeFindFileAndLine，eeFindFileNamesOnly 或 eeFindLineOnly 合用。 |
| eeFindNext | 從游標處往下進行搜尋。 |
| eeFindMatchDotNL | 規則運算式 "." 符合新行字元。 |
| eeFindOutput | 把擷取結果顯示在輸出列中。一定要與 eeFindExtract 合用。 |
| eeFindPrevious | 從游標處往上搜尋字串。 |
| eeFindReplaceCase | 區分大小寫。 |
| eeFindReplaceEmbeddedNL | 在 CSV 文件中只比對內嵌新行，不比對其他新行。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 聯用。 |
| eeFindReplaceOnlyWord | 符合整個單字。 |
| eeFindReplaceOpenDoc | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| eeFindReplaceQuiet | 狀態列上不顯示訊息如果沒有找到任何字串的話。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 聯用。 |
| eeFindReplaceSelOnly | 僅在選區內搜尋。 |
| eeFindSaveHistory | 為重複搜尋儲存搜尋過的字串。 |
| eeFindSelectAll | 選取所有符合的字串。 |

`nExFlags`

指定一個下列值的組合。但是，eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中只能指定一個。如果不指定，那麼會使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindBOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| eeExFindCountFrequency | 根據擷取結果建立一個常用字串表。必須與 eeFindExtract 和 eeFindLineOnly 或 eeFindMatchedOnly 結合使用。必須啟用視窗索引標籤。 |
| eeExFindEOL | 規則運算式 ‘$’ 可符合選取部分的結尾。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindLookaround | 只在選區內進行規則運算式搜尋時用環顧。 |
| eeExFindNoOverlap | 尋找下一個或上一個符合項時，排除重疊字串。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindRegexBoost | 把 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 區分 CR 和 LF。 |

## 返回值

返回 1 如果搜尋字串被找到；如果沒有找到搜尋字串，則返回0。如果 eeFindCount，eeFindBookmark，eeFindSelectAll，eeFindExtract 旗標被指定，那麼返回值就是文件中符合的字串所出現的次數。

## 備註

如果搜尋到達文件的結尾，會出現訊息詢問是否從開頭繼續搜尋。若要在搜尋時不顯示此訊息，請在 `nFlags` 中加上 eeFindReplaceQuiet。

## 範例

### \[JavaScript\]

以下範例會選取下一個數字。

```javascript
if( !document.selection.Find( "\\d+", eeFindNext | eeFindReplaceRegExp | eeFindReplaceQuiet ) ) {
	alert( "Not found" );
}
```

以下範例會顯示「apple」在文件中出現的次數。

```javascript
n = document.selection.Find( "apple", eeFindCount | eeFindReplaceCase );
alert( n );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
