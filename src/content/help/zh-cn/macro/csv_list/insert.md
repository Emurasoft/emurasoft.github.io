# Insert 方法 (CsvList 集合)

在列表的指定位置插入 CSV 格式的副本。

### \[JavaScript\]

```javascript
list.Insert( Index, obj );
```

### \[VBScript\]

```vbscript
list.Insert Index, obj
```

## 参数

`Index`

将项目的索引指定为基于 1 的整数。指定 1 可将项目插入到最前面，指定 `Count` + 1 可将其添加到末尾。

`obj`

指定一个 [`Csv` 对象](../csv/index)。插入的是该对象的副本。如果指定其他对象，则会发生错误。

## 示例

### \[JavaScript\]

下面的示例在列表末尾添加第一个 CSV 格式的副本，并更改其名称。

```javascript
csvs = editor.CsvList;
csvs.Insert( csvs.Count + 1, csvs.Item( 1 ) );
csvs.Item( csvs.Count ).Name = "My format";
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
