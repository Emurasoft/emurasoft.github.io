# CsvList 属性 (Editor 对象)

检索或设置 [`CsvList` 集合](../csv_list/index)。

### \[JavaScript\]

```javascript
csvs = editor.CsvList;
editor.CsvList = csvs;
```

### \[VBScript\]

```vbscript
Set csvs = editor.CsvList
editor.CsvList = csvs
```

## 备注

要设置的对象必须是从此属性检索到的 CsvList 集合。如果指定其他对象，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例显示 CSV 格式的数量。

```javascript
alert( editor.CsvList.Count );
```

## 版本

支持 EmEditor 19.4 或之后的版本。
