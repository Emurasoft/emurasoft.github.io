# ExtractColumns 方法 (Document 物件)

抽出 CSV 文件中的指定欄並建立新文件。

### \[JavaScript\]

```javascript
document.ExtractColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.ExtractColumns strColumns
```

## 參數

`strColumns`

指定要包含在輸出文件中的欄的字串。此值是以逗號分隔的欄的組合。每欄可以是欄的第一行，也可以是冒號 (:) 後跟欄的索引。例如，":1,:3" 將輸出使用中的文件的第一欄和第三欄，"first\_name,last\_name" 將輸出第一行與 "first\_name" 或 "last\_name" 符合的欄。用 "+" 代替 "," 可與前一欄串連，用 "\|" 代替 "," 可使用第一個非空值。

## 範例

### \[JavaScript\]

以下範例會將第 1 欄和第 3 欄擷取到新文件中。

```javascript
document.ExtractColumns( ":1,:3" );
```

## 版本

支援 EmEditor Professional 18.4 或之後的版本。
