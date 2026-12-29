# Filter 方法 (Document 物件)

用指定的字串以及設定來篩選文件。

### \[JavaScript\]

```javascript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] );
```

### \[VBScript\]

```vbscript
nCount = document.Filter( strFilter, iColumn, flags[, xBegin[, xEnd[, ExFlags[ , nVisibleLinesAbove[ , nVisibleLinesBelow]]]]] )
```

## 參數

`strFilter`

指定一個要搜尋的字串。如果指定了空字串且ExFlags為0，則將中止目前的篩選。

`iColumn`

指定您想要搜尋的以 1 為基準文字的欄位的索引；如果您要搜尋整行，可以指定 0 ；如果您要用字元數把開始以及結束的文字指定為 `xBegin` 和 `xEnd`，可以指定 -1。

`flags`

從如下值中指定一個組合。

|     |     |
| --- | --- |
| eeFindContinue | 指定下次呼叫的 Filter 方法不會清除篩選記錄。在呼叫 Filter 方法之後，這個篩選不會被馬上應用。您可以在您要進行多個級別的篩選時，使用這個旗標。它與 eeFindKeepPrevious 旗標相同，但由於實際的篩選不會在每次呼叫訊息時被應用，這個方法更適用於多個篩選級別。 |
| eeFindKeepPrevious | 指定 Filter 方法不能在應用新篩選前清除已存在的篩選記錄。您可以在您要進行多個級別的篩選時，使用這個旗標。 |
| eeFindLogicalOr | 指定一個邏輯分離 (logical OR) 到之前的層級上在多層級篩選的情況下。 |
| eeFindNegative | 顯示篩選工具列並排除與指定字串符合的行。 |
| eeFindRemoveLast | 刪除前一次新增的篩選級別。 |
| eeFindReplaceCase | 大小寫需符合。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 或 eeExFindNumberRange 合用。 |
| eeFindReplaceOnlyWord | 整個單字需符合。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 或 eeExFindNumberRange 合用。 |
| eeFindWholeString | 符合整個字串。 |

`xBegin`

指定您想要搜尋的文字的欄位開始的索引 (用邏輯字元數) ；您也可以指定 0 如果您想要把文字的最後一部分作為 `xEnd`。要使這個欄位有效， `iColumn` 值必須是 -1。

`xEnd`

指定您想要搜尋的文字的欄位結束的索引 (用邏輯字元數) ；您也可以指定 0 如果您想要搜尋所有剩下的文字。要使這個欄位有效， `iColumn` 值必須是 -1。

`ExFlags`

指定一個下列值的組合。

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 僅符合書籤行。此旗標不能與 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 符合換行符號為「CR + LF」的行。此旗標必須與 eeExFindMatchNL 結合使用。 |
| eeExFindCrOnly | 符合換行符號為「僅 CR」的行。此旗標必須與 eeExFindMatchNL 結合使用。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindLfOnly | 符合換行符號為「僅 LF」的行。此旗標必須與 eeExFindMatchNL 結合使用。 |
| eeExFindLinkFile | 指定 `strFilter` 是連結檔案的檔案路徑，該連結檔案包含多個由換行符分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab的字串。 `strFilter` 可能是 EmEditor 安裝路徑的相對路徑。它可能包含環境變數，例如 %USERPROFILE%。 |
| eeExFindMatchNL | 符合指定的換行符號。此旗標應與 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 結合使用。 |
| eeExFindNLOthers | 符合沒有換行符號的行。這些行包括檔案的最後一行以及非常長的行，例如繼續到下一行而沒有換行符號的行。此旗標必須與 eeExFindMatchNL 結合使用。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 結合使用。 |
| eeExFindUnbookmarkedOnly | 僅符合不是書籤行的行。此旗標不能與 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一個開始篩選。此旗標不能與 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一個結束篩選。此旗標不能與 eeExFilterBegin 合用。 |

`nVisibleLinesAbove`

指定要在符合的行上方顯示的額外的可見行數 (0 到 20)。如果指定了 -1，則使用先前使用的值。如果省略，則使用 0。

`nVisibleLinesBelow`

指定要在符合的行下方顯示的額外的可見行數 (0 到 20)。如果指定了 -1，則使用先前使用的值。如果省略，則使用 0。

## 返回值

返回值是與指定字串符合的行數。如果指定的字串為空，並且未指定 eeExFindBookmarkedOnly、eeExFindUnbookmarkedOnly 和 eeExFindMatchNL 中的任何一個，則返回值為 -1。如果指定了 eeFindContinue，則返回值為 0。

## 備註

不會搜尋位於 `xEnd` 的字元。例如，若要搜尋前 5 個字元，請將 `xBegin` 指定為 1，並將 `xEnd` 指定為 6。若要搜尋最後 5 個字元，請指定 0 和 6。

## 範例

### \[JavaScript\]

以下範例只顯示包含「apple」或「cherry」的行。

```javascript
document.Filter( "apple|cherry", 0, eeFindReplaceRegExp );
```

以下範例只顯示 CSV 文件中第 2 欄為「Rome」的行。

```javascript
document.Filter( "Rome", 2, eeFindWholeString );
```

以下範例會隱藏包含「apple」的行，並顯示符合的行數。

```javascript
nCount = document.Filter( "apple", 0, eeFindNegative );
alert( nCount + " lines" );
```

以下範例會移除篩選。

```javascript
document.Filter( "", 0, 0 );
```

## 版本

支援 EmEditor Professional 14.7 或之後的版本。
