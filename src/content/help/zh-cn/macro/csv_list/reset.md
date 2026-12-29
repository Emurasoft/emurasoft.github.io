# Reset 方法 (CsvList 集合)

将 CSV 格式的列表恢复为默认值。

### \[JavaScript\]

```javascript
list.Reset();
```

### \[VBScript\]

```vbscript
list.Reset
```

## 备注

只有将集合分配给 Editor 对象的 [`CsvList` 属性](../editor/csv_list) 时，该更改才会被保存。

## 示例

### \[JavaScript\]

下面的示例将 EmEditor 的 CSV 格式恢复为默认值。

```javascript
csvs = editor.CsvList;
csvs.Reset();
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
