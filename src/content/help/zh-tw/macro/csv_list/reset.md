# Reset 方法 (CsvList 集合)

將 CSV 格式的清單還原為預設值。

### \[JavaScript\]

```javascript
list.Reset();
```

### \[VBScript\]

```vbscript
list.Reset
```

## 備註

只有將集合分配給 Editor 物件的 [`CsvList` 屬性](../editor/csv_list) 時，該變更才會被儲存。

## 範例

### \[JavaScript\]

以下範例會將 EmEditor 的 CSV 格式還原為預設值。

```javascript
csvs = editor.CsvList;
csvs.Reset();
editor.CsvList = csvs;
```

## 版本

支援 EmEditor 19.4 或之後的版本。
