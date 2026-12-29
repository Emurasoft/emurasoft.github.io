# Remove 方法 (CsvList 集合)

從清單中移除 CSV 格式。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 參數

`Index`

將項目的索引指定為基於 1 的整數。

## 備註

只有將集合指派給 Editor 物件的 [`CsvList` 屬性](../editor/csv_list)時，才會儲存變更。

## 範例

### \[JavaScript\]

以下範例會移除最後一個 CSV 格式。

```javascript
csvs = editor.CsvList;
csvs.Remove( csvs.Count );
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
