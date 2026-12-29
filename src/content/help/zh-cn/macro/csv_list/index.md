# CsvList 集合

CsvList 集合提供 [`Csv` 对象](../csv/index) 的集合。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Count`](count) | 检索 Csv 对象的数目。 |
| [`Item`](item) | 检索指定索引的 [`Csv` 对象](../csv/index)。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Add`](add) | 将 CSV 格式添加到列表的末尾。 |
| [`Insert`](insert) | 在列表的指定位置插入 CSV 格式的副本。 |
| [`Remove`](remove) | 从列表中删除 CSV 格式。 |
| [`Reset`](reset) | 将 CSV 格式的列表恢复为默认值。 |

## 备注

只有将集合分配给 Editor 对象的 [`CsvList` 属性](../editor/csv_list) 时（例如 `editor.CsvList = csvs;`），对集合所做的更改（包括对其 `Csv` 对象属性的更改）才会被保存。

## 示例

### \[JavaScript\]

```javascript
csvs = new Enumerator( editor.CsvList );
for( ; !csvs.atEnd(); csvs.moveNext() ){
item = csvs.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In editor.CsvList
alert item.Name
Next
```

## 版本

支持 EmEditor 19.4 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
count
insert
item
remove
reset
```
