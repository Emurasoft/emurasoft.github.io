# Insert 方法 (CsvList 集合)

插入一個項目。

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

指定一個 [`Csv` 對象](../csv/index)。插入的是該對象的副本。如果指定了其他對象，會發生錯誤。

## 版本

支援 EmEditor 19.4 或之後的版本。
