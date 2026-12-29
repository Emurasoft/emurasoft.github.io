# Remove 方法 (CsvList 集合)

从列表中删除 CSV 格式。

### \[JavaScript\]

```javascript
list.Remove( Index );
```

### \[VBScript\]

```vbscript
list.Remove Index
```

## 参数

`Index`

将项目的索引指定为基于 1 的整数。

## 备注

只有将集合分配给 Editor 对象的 [`CsvList` 属性](../editor/csv_list)时，该更改才会被保存。

## 示例

### \[JavaScript\]

下面的示例删除最后一个 CSV 格式。

```javascript
csvs = editor.CsvList;
csvs.Remove( csvs.Count );
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
