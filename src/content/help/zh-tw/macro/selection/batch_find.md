# BatchFind 方法 (Selection 物件)

搜尋多個字串。

### \[JavaScript\]

```javascript
nFound = document.selection.BatchFind( filters, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchFind( filters, nFlags[, nExFlags] )
```

## 參數

`filters`

指定包含搜尋字串和旗標的 [`Filters` 集合](../filters/index)。

`nFlags`

指定一個以下值的組合:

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
| eeFindMatchDotNL | 規則運算式 "." 符合換行符。 |
| eeFindOutput | 把擷取結果顯示在輸出列中。一定要與 eeFindExtract 合用。 |
| eeFindPrevious | 從游標處往上搜尋字串。 |
| eeFindReplaceEmbeddedNL | 在 CSV 文件中只符合嵌入式換行，不符合其他換行。 |
| eeFindReplaceOpenDoc | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| eeFindReplaceQuiet | 狀態列上不顯示訊息如果沒有找到任何字串的話。 |
| eeFindReplaceSelOnly | 僅在選區內搜尋。 |
| eeFindSelectAll | 選取所有符合的字串。 |

`nExFlags`

指定一個以下值的組合。但是，eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中只能指定一個。如果不指定，那麼會使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindBOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| eeExFindCountFrequency | 根據擷取結果建立一個常用字串表。必須與 eeFindExtract 和 eeFindLineOnly 或 eeFindMatchedOnly 結合使用。必須啟用視窗標籤頁。 |
| eeExFindEOL | 規則運算式 ‘$’ 可符合選取部分的末尾。 |
| eeExFindLookaround | 只在選區內進行規則運算式搜尋時用環顧。 |
| eeExFindRegexBoost | 把 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 區分 CR 和 LF。 |

## 返回值

返回 1 如果搜尋字串被找到；如果沒有找到搜尋字串，則返回 0。如果 eeFindCount，eeFindBookmark，eeFindSelectAll，eeFindExtract 旗標被指定，那麼返回值就是文件中符合的字串所出現的次數。

## 範例

### \[JavaScript\]

以下範例會在包含「apple」或「banana」的行上設定書籤。

```javascript
fs = editor.filters;
fs.AddFind( "apple", 0 );
fs.AddFind( "banana", 0 );
document.selection.BatchFind( fs, eeFindBookmark );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
