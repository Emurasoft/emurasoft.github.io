# BatchReplace 方法 (Selection 物件)

取代多個字串。

### \[JavaScript\]

```javascript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] );
```

### \[VBScript\]

```vbscript
nFound = document.selection.BatchReplace( filters, nFlags[, nExFlags] )
```

## 參數

`filters`

指定包含搜尋和取代字串和旗標的 [`Filters` 集合](../filters/index)。

`nFlags`

指定下列值的組合。必須指定 eeReplaceAll 或 eeFindExtract，否則該方法會失敗。

|     |     |
| --- | --- |
| eeFindExtract | 擷取符合的字串，並將其取代為取代字串。如果在 `nExFlags` 中未指定 eeExFindInsertColumn，則將結果擷取到新文件中。此時，每個篩選必須使用規則運算式或數字範圍，並且取代字串不能為空。<br>如果在 `nExFlags` 中指定 eeExFindInsertColumn，則將結果插入為新欄。此時，CSV 文件必須處於使用中狀態，並且必須選擇一欄或多欄。如果每個篩選不使用規則運算式或數字範圍，則取代字串必須為空，新欄將包含符合的字串。 |
| eeFindMatchDotNL | 規則運算式 "." 符合換行符。 |
| eeFindOutput | 把擷取結果顯示在輸出列中。一定要與 eeFindExtract 合用。 |
| eeFindReplaceEmbeddedNL | 在 CSV 文件中只符合嵌入式換行，不符合其他換行。 |
| eeFindReplaceOpenDoc | 在同一個框架視窗中，搜尋所有開啟的文件。 |
| eeFindReplaceQuiet | 狀態列上不顯示訊息如果沒有找到任何字串的話。 |
| eeFindReplaceSelOnly | 僅在選區內搜尋。 |
| eeReplaceAll | 一次性全部取代。 |

`nExFlags`

指定一個以下值的組合。但是，eeExFindRegexBoost，eeExFindRegexOnigmo 和 eeExFindRegexOnigmoPerl 中只能指定一個。如果不指定，那麼會使用預設的規則運算式引擎。

|     |     |
| --- | --- |
| eeExFindBOL | 規則運算式 ‘^’ 可符合選取部分的開頭。 |
| eeExFindEOL | 規則運算式 ‘$’ 可符合選取部分的末尾。 |
| eeExFindInsertColumn | 為擷取的欄建立一個新的 CSV 欄。必須在 nFlags 中指定 eeFindExtract。新欄將插入到原始欄的右側。 |
| eeExFindLookaround | 只在選區內進行規則運算式搜尋時用環顧。 |
| eeExFindMulti | 執行 **多項全部取代**。如果未指定，則執行 **批次全部取代**。詳情請參閱 [**批次和多項之間的區別**](../../howto/search/batch_vs_bulk)。 |
| eeExFindRegexBoost | 把 Boost.Regex 作為規則運算式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作為規則運算式引擎，Ruby 語法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作為規則運算式引擎，Perl 語法。 |
| eeExFindSeparateCRLF | 區分 CR 和 LF。 |

## 返回值

返回被取代或擷取的符合字串數。如果沒有找到字串，則返回 0。

## 範例

### \[JavaScript\]

以下範例會將「apple」取代為「banana」，並將「banana」取代為「apple」。使用 eeExFindMulti 時，已取代的字串不會再次被取代。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "banana", 0 );
fs.AddReplace( "banana", "apple", 0 );
n = document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
