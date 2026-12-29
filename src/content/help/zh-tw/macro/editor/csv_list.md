# CsvList 屬性 (Editor 物件)

檢索或設定 [`CsvList` 集合](../csv_list/index)。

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

## 備註

要設定的物件必須是從此屬性檢索到的 CsvList 集合。如果指定了其他物件，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會顯示 CSV 格式的數目。

```javascript
alert( editor.CsvList.Count );
```

## 版本

支援 EmEditor 19.4 或之後的版本。
