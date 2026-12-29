# Add 方法 (CsvList 集合)

将 CSV 格式添加到列表的末尾。

### \[JavaScript\]

```javascript
list.Add( strName, strDelimiter );
```

### \[VBScript\]

```vbscript
list.Add strName, strDelimiter
```

## 参数

`strName`

指定一个名称。名称的长度必须为 1 到 39 个字符。

`strDelimiter`

指定一个分隔符。分隔符的长度必须为 1 到 39 个字符。

## 备注

该集合最多可以包含 64 个项目。

只有将集合分配给 Editor 对象的 [`CsvList` 属性](../editor/csv_list)时，该更改才会被保存。

## 示例

### \[JavaScript\]

下面的示例添加使用竖线的 CSV 格式。

```javascript
csvs = editor.CsvList;
csvs.Add( "Vertical bar", "|" );
editor.CsvList = csvs;
```

## 版本

支持 EmEditor 19.4 或之后的版本。
