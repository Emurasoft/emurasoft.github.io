# Replace 方法 (Selection 物件)

在文件中取代一個字串。

### \[JavaScript\]

```javascript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.Replace( strFind, strReplace, nFlags[, nExFlags] )
```

## 參數

`strFind`

指定一個要搜尋的字串。如果指定 eeExFindNumberRange，此字串是以區間表示的數字範圍。

`strReplace`

指定要取代為的字串。

`nFlags`

指定一個下列值的組合:

|     |     |
| --- | --- |
| eeFindAround | 到達文件末尾時，移至文件開頭再搜尋。 |
| eeFindExtract | 擷取符合的字串，並將其取代為 `strReplace`。如果在 `nExFlags` 中未指定 eeExFindInsertColumn，則將結果擷取到新文件中。此時，`strFind` 必須使用規則運算式或數字範圍，並且 `strReplace` 不能為空。<br>如果在 `nExFlags` 中指定 eeExFindInsertColumn，則將結果插入為新欄。此時，CSV 文件必須處於使用中狀態，並且必須選擇一欄或多欄。如果 `strFind` 不使用規則運算式或數字範圍，則 `strReplace` 必須為空，新欄將包含符合的字串。 |
| eeFindMatchDotNL | 規則運算式 "." 符合新行字元。 |
| eeFindOutput | 將擷取結果顯示為輸出列中的清單。必須與 eeFindExtract 結合使用。 |
| eeFindReplaceCase | 區分大小寫。 |
| eeFindReplaceEmbeddedNL | 在 CSV 文件中只比對內嵌新行，不比對其他新行。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 聯用。 |
| eeFindReplaceOnlyWord | 符合整個單字。 |
| eeFindReplaceOpenDoc | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| eeFindReplaceQuiet | 狀態列上不顯示訊息如果沒有找到任何字串的話。 |
| eeFindReplaceRegExp | 為 strFind 用規則運算式。不能與 eeFindReplaceEscSeq 聯用。如果此旗標與 eeFindExtract 聯用，則產生的符合項將被取代為 strReplace。 |
| eeFindReplaceSelOnly | 僅在選區內搜尋。 |
| eeFindSaveHistory | 為重複搜尋儲存搜尋過的字串。 |
| eeReplaceAll | 立即取代全部。 |
| eeReplaceSelOnly | 僅取代選定內容。 |

`nExFlags`

指定一個下列值的組合。但是，eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中只能指定一個。如果不指定，那麼會使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindBOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| eeExFindEOL | 規則運算式 ‘$’ 可符合選取部分的結尾。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindInsertColumn | 為擷取的欄建立新的 CSV 欄。必須在 nFlags 中指定 eeFindExtract。新欄將插入在原始欄的右側。 |
| eeExFindLookaround | 只在選區內進行規則運算式搜尋時用環顧。 |
| eeExFindNoOverlap | 尋找下一個或上一個符合項時，排除重疊字串。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindRegexBoost | 把 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 區分 CR 和 LF。 |

## 返回值

如果指定 eeReplaceAll 或 eeFindExtract，則返回被取代的字串數。否則，如果找到字串，返回 1；如果沒有找到，返回 0。

## 範例

### \[JavaScript\]

以下範例會將所有「apple」取代為「orange」，並顯示已取代的字串數目。

```javascript
n = document.selection.Replace( "apple", "orange", eeReplaceAll | eeFindReplaceCase );
alert( n );
```

以下範例會使用規則運算式，將每一行的單字和數字對調。

```javascript
document.selection.Replace( "^(\\w+) (\\d+)$", "\\2 \\1", eeReplaceAll | eeFindReplaceRegExp );
```

## 版本

支援 EmEditor 4.00 或之後的版本。
