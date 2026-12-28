# Join 方法 (Editor 物件)

按指定索引鍵欄，用一個與 JOIN 操作類似的方法合併兩個 CSV 文件，並建立一個新文件。必須啟用標籤頁，否則會發生錯誤。

### \[JavaScript\]

```javascript
n = editor.Join( nFlags, strDocument1, strColumn1, strDocument2, strColumn2, strSelect[, strSeparator[, nLimit]] );
```

### \[VBScript\]

```vbscript
n = editor.Join( nFlags, strDocument1, strColumn1, strDocument2, strColumn2, strSelect[, strSeparator[, nLimit]] )
```

## 參數

`nFlags`

您能從如下值中指定一個組合。不能組合 eeJoinSimpleMerge，eeJoinContain，eeJoinStartWith，eeJoinEndWith，eeJoinMatchSplitBoth，和 eeJoinMatchSplitOne。

|     |     |
| --- | --- |
| eeJoinUniqueKey1 | 第一個文件中指定的索引鍵欄包含一個唯一索引鍵。 |
| eeJoinUniqueKey2 | 第二個文件中指定的索引鍵欄包含一個唯一索引鍵。 |
| eeJoinIncludeAll1 | 第一個文件中的所有行都會被包括在輸出中。如果第一個文件中的行沒有符合的結果，輸出文件將包含空的儲存格。 |
| eeJoinIncludeAll2 | 第二個文件中的所有行都會被包括在輸出中。如果第二個文件中的行沒有符合的結果，輸出文件將包含空的儲存格。 |
| eeJoinMatchCase | 大小寫符合。 |
| eeJoinSimpleMerge | 不比較索引鍵，直接合併兩個文件。如果指定該選項，那麼 `strColumn1` 和 `strColumn2` 的參數會被忽略。 |
| eeJoinIgnoreHeadings1 | 忽略第一個文件中的標題，讓第一個文件中的標題能在合併後的檔案中保留。 |
| eeJoinIgnoreHeadings2 | 忽略第二個文件中的標題。 |
| eeJoinContain | Key1 包含 Key2。 |
| eeJoinStartWith | Key1 以 Key2 開始。 |
| eeJoinEndWith | Key1 以 Key2 結尾。 |
| eeJoinMatchSplitBoth | 兩個分割的字串都符合。 |
| eeJoinMatchSplitOne | Key1 符合分割的 Key2。 |
| eeJoinFuzzy | 使用模糊比對。 此旗標不能與 eeJoinEndWith、eeJoinMatchSplitBoth 或 eeJoinMatchSplitOne 結合使用。此旗標會使過程變慢。 |
| eeJoinSwap | Key1 和 Key2 互換，如果還指定了 eeJoinContain，eeJoinStartWith，eeJoinEndWith，或 eeJoinMatchSplitOne。 |

`strDocument1`

指定字串來識別第一個文件。這個值可以是檔案名，檔案名以及路徑，或一個冒號 (:) 後跟目前的群組中指定文件的索引號。例如，"filename.csv"，"C:\\data\\filename.csv" (如果是 JavaScript，"C:\\\\data\\\\filename.csv")，或 ":2"。

`strColumn1`

指定字串來識別第一個文件的索引鍵欄。此值可以是欄的第一行、冒號 (:) 後跟欄的索引號，或數字範圍。例如，"first\_name"、":5"、"1-5" 或 "2-"。

`strDocument2`

指定字串來識別第二個文件。這個值的格式與 strDocument1 格式相同。

`strColumn2`

指定字串來識別第二個文件的索引鍵欄。這個值的格式與 strColumn1 格式相同。

`strSelect`

指定字串來選擇要包括在輸出文件中的欄。例如，"file1.csv>column1,file2.csv>column2"。用 '+' 代替 ',' 可與前一欄串連，用 '\|' 可使用第一個非空值。

`strSeparator`

在分割儲存格時，將字串指定為分隔符。除非指定 eeJoinMatchSplitBoth 或 eeJoinMatchSplitOne，否則將忽略此參數。

`nLimit`

指定每個儲存格的最大分割次數。如果省略或指定為 0，則該方法將不限制分割次數。除非指定 eeJoinMatchSplitBoth 或 eeJoinMatchSplitOne，否則將忽略此參數。

## 返回值

返回值是新文件的行數。

## 範例

### \[JavaScript\]

以下範例會依第一欄合併兩個開啟的 CSV 文件。

```javascript
n = editor.Join( eeJoinIncludeAll1, "names.csv", ":1", "cities.csv", ":1", "names.csv>:1,names.csv>:2,cities.csv>:2" );
```

## 版本

支援 EmEditor 14.8 或之後的版本。
