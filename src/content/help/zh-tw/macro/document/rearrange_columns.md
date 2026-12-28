# RearrangeColumns 方法 (Document 物件)

重排 CSV 欄。

### \[JavaScript\]

```javascript
document.RearrangeColumns( strColumns );
```

### \[VBScript\]

```vbscript
document.RearrangeColumns strColumns
```

## 參數

`strColumns`

指定一個字串來指示要重新排列的欄的順序。例如，"1, 3, 5" 表示結果將包括原始 CSV 文件的第一欄，第三欄，和第五欄。

## 範例

### \[JavaScript\]

以下範例會將第 3 欄移動到第一欄。

```javascript
document.RearrangeColumns( "3,1,2" );
```

## 版本

支援 EmEditor Professional v22.1 或之後的版本。
