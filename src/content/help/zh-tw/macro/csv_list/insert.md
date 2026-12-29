# Insert 方法 (CsvList 集合)

在清單的指定位置插入 CSV 格式的複本。

### \[JavaScript\]

```javascript
list.Insert( Index, obj );
```

### \[VBScript\]

```vbscript
list.Insert Index, obj
```

## 參數

`Index`

將項目的索引指定為基於 1 的整數。指定 1 可將項目插入到最前面，指定 `Count` + 1 可將項目新增到最後。

`obj`

指定一個 [`Csv` 物件](../csv/index)。插入的是該物件的副本。如果指定了其他物件，會發生錯誤。

## 範例

### \[JavaScript\]

以下範例會在清單的結尾新增第一個 CSV 格式的複本，並變更其名稱。

```javascript
csvs = editor.CsvList;
csvs.Insert( csvs.Count + 1, csvs.Item( 1 ) );
csvs.Item( csvs.Count ).Name = "My format";
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
