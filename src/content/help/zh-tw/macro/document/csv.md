# Csv 屬性 (Document 物件)

檢索 [`Csv` 物件](../csv/index)。

### \[JavaScript\]

```javascript
mycsv = document.Csv;
```

### \[VBScript\]

```vbscript
Set mycsv = document.Csv
```

## 範例

### \[JavaScript\]

以下範例會顯示目前 CSV 格式的名稱和分隔符號。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + ": " + mycsv.Delimiter );
```

## 版本

支援 EmEditor 15.2 或之後的版本。
