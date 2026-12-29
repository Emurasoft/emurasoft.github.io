# Add 方法 (Filters 集合)

將篩選新增到清單的結尾。

### \[JavaScript\]

```javascript
list.Add( strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ] );
```

### \[VBScript\]

```vbscript
list.Add strFilter, bEnabled [, iColumn [, nFlags [, xBegin [, xEnd [, strReplace [, nExFlags ] ] ] ] ] ]
```

## 參數

`strFilter`

指定一個要搜尋的字串。

`bEnabled`

指定是否要啟用這個篩選。

`iColumn`

指定要搜尋的文字的欄的索引 (從 1 開始)。如果要搜尋整行，請指定 0；如果要以字元數透過 `xBegin` 和 `xEnd` 指定文字的開始和結尾，請指定 -1。

`nFlags`

指定一個下列值的組合。

|     |     |
| --- | --- |
| eeFindLogicalOr | 如果篩選有多個層級，則指定與上一個層級的邏輯或 (logical OR) 運算。 |
| eeFindNegative | 顯示篩選工具列並排除與指定字串符合的行。 |
| eeFindReplaceCase | 大小寫需符合。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整個單字需符合。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 合用。 |
| eeFindWholeString | 符合整個字串。 |

`xBegin`

指定要搜尋的文字的起始欄的索引 (邏輯字元數)。如果要從文字末尾開始計數並以 `xEnd` 指定，請指定 0。要啟用此欄位，`iColumn` 必須是 -1。

`xEnd`

指定要搜尋的文字的末尾欄的索引 (邏輯字元數)。如果要搜尋剩餘的所有文字，請指定 0。要啟用此欄位，`iColumn` 必須是 -1。

`strReplace`

指定要取代為的字串。

`nExFlags`

指定一個以下值的組合:

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 僅符合書籤行。此旗標不能與 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 符合換行字元為 CR 和 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindCrOnly | 符合換行字元僅是 CR 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindLfOnly | 符合換行字元僅是 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindMatchNL | 符合指定的換行字元。此旗標應與 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 合用。 |
| eeExFindNLOthers | 符合沒有換行字元的行。這些行包括檔案的最後一行和很長的行，這些行繼續到下一行而沒有換行字元。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindUnbookmarkedOnly | 僅符合未標示為書籤的行。此旗標不能與 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一個開始篩選。此旗標不能與 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一個結束篩選。此旗標不能與 eeExFilterBegin 合用。 |
| eeExFindLinkFile | 指定 `strFilter` 是連結檔案的檔案路徑，該連結檔案包含多個用換行字元分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab 的字串。 `strFilter` 可以是 EmEditor 安裝路徑的相對路徑。它可以包含環境變數，例如 %USERPROFILE%。要指定正在執行的巨集資料夾中的檔案，請使用以下形式：<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindFuzzy | 使用模糊比對。 |

## 備註

不會搜尋位於 `xEnd` 的字元。例如，若要搜尋前 5 個字元，請將 `xBegin` 指定為 1，並將 `xEnd` 指定為 6。若要搜尋最後 5 個字元，請指定 0 和 6。

## 範例

### \[JavaScript\]

以下範例只顯示包含「apple」或「cherry」的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "apple", true );
fs.Add( "cherry", true, 0, eeFindLogicalOr );
document.filters = fs;
```

## 版本

支援 EmEditor 16.0 或之後的版本。`strReplace` 和 `nExFlags` 參數是在版本 19.9 中新增的。
