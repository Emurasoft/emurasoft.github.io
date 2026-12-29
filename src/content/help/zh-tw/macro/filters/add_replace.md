# AddReplace 方法 (Filters 集合)

新增一組要搜尋的字串和新的字串，以便將集合用於 `BatchReplace` 或 `BatchReplaceInFiles` 方法。

### \[JavaScript\]

```javascript
list.AddReplace( strFind, strReplace [, nFlags [, nExFlags ] ] );
```

### \[VBScript\]

```vbscript
list.AddReplace strFind, strReplace [, nFlags [, nExFlags ] ]
```

## 參數

`strFind`

指定要搜尋的字串。

`strReplace`

指定一個要取代為的字串。

`nFlags`

指定一個以下值的組合。

|     |     |
| --- | --- |
| eeFindReplaceCase | 符合大小寫。 |
| eeFindReplaceEscSeq | 使用逸出序列。不能與 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整個單字需符合。 |
| eeFindReplaceRegExp | 使用規則運算式搜尋字串。不能與 eeFindReplaceEscSeq 合用。 |

`nExFlags`

指定一個以下值的組合:

|     |     |
| --- | --- |
| eeExFindLinkFile | 指定 `strFind` 是連結檔案的檔案路徑，該連結檔案包含多個用換行字元分隔的搜尋字串。如果一行中包含 Tab，則搜尋字串是第一個不包含 Tab 的字串，取代字串則是第二個字串。 `strFind` 可以是 EmEditor 安裝路徑的相對路徑。它可以包含環境變數，例如 %USERPROFILE%。要指定正在執行的巨集資料夾中的檔案，請使用以下形式：<br>ScriptFullName.substr( 0, ScriptFullName.lastIndexOf( "\\\\" ) + 1 ) + "LinkFile.txt" |
| eeExFindNumberRange | 符合 [數字範圍運算式](../../howto/search/number_range_syntax)。此旗標不能與 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindFuzzy | 使用模糊比對。 |

## 範例

### \[JavaScript\]

以下範例會一次取代兩個單字。

```javascript
fs = editor.filters;
fs.AddReplace( "apple", "orange" );
fs.AddReplace( "cherry", "grape" );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 版本

支援 EmEditor Professional 19.9 或之後的版本。
