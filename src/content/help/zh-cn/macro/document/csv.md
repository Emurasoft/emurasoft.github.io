# Csv 属性 (Document 对象)

检索 [`Csv` 对象](../csv/index)。

### \[JavaScript\]

```javascript
mycsv = document.Csv;
```

### \[VBScript\]

```vbscript
Set mycsv = document.Csv
```

## 示例

### \[JavaScript\]

下面的示例显示当前 CSV 格式的名称和分隔符。

```javascript
mycsv = document.Csv;
alert( mycsv.Name + ": " + mycsv.Delimiter );
```

## 版本

支持 EmEditor 15.2 或之后的版本。
