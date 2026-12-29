# AddFind 方法 (Filters 集合)

新增要搜尋的字串，以便將集合用於 `BatchFind` 或 `BatchFindInFiles` 方法。

### \[JavaScript\]

```javascript
list.AddFind( strFind [, nFlags [, nExFlags ] ] );
```

### \[VBScript\]

```vbscript
list.AddFind strFind [, nFlags [, nExFlags ] ]
```

## 參數

`strFind`

指定要搜尋的字串。

`nFlags`

指定一個以下值的組合。

|     |     |
| --- | --- |
| eeFindLogicalOr | 如果篩選有多個層級，則指定與上一個層級的邏輯或 (logical OR) 運算。 |
| eeFindNegative | 顯示「篩選」工具列，並排除與指定字串符合的行。 |
| eeFindReplaceCase | 符合大小寫。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整個單字需符合。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 合用。 |
| eeFindWholeString | 符合整個字串。 |

`nExFlags`

指定一個以下值的組合:

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 僅符合書籤行。此旗標不能與 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 符合換行字元為 CR 和 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindCrOnly | 符合換行字元僅是 CR 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindFuzzy | 使用模糊比對。 |
| eeExFindLfOnly | 符合換行字元僅是 LF 的行。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindLinkFile | 指定 `strFind` 是連結檔案的檔案路徑，該連結檔案包含多個用換行字元分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab 的字串。 `strFind` 可以是 EmEditor 安裝路徑的相對路徑。它可以包含環境變數，例如 %USERPROFILE%。要指定正在執行的巨集資料夾中的檔案，請使用以下形式：<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindMatchNL | 符合指定的換行字元。此旗標應與 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 合用。 |
| eeExFindNLOthers | 符合沒有換行字元的行。這些行包括檔案的最後一行和很長的行，這些行繼續到下一行而沒有換行字元。此旗標必須與 eeExFindMatchNL 合用。 |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindUnbookmarkedOnly | 僅符合未標示為書籤的行。此旗標不能與 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一個開始篩選。此旗標不能與 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一個結束篩選。此旗標不能與 eeExFilterBegin 合用。 |

## 範例

### \[JavaScript\]

以下範例會尋找包含「apple」或「cherry」的行，並將其擷取到新文件中。

```javascript
fs = editor.filters;
fs.AddFind( "apple" );
fs.AddFind( "cherry" );
document.selection.BatchFind( fs, eeFindExtract | eeFindLineOnly );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
