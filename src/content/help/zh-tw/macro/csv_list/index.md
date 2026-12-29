# CsvList 集合

CsvList 集合提供 [`Csv` 物件](../csv/index) 的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索 Csv 物件的數目。 |
| [`Item`](item) | 檢索指定索引的 [`Csv` 物件](../csv/index)。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 將 CSV 格式新增到清單的結尾。 |
| [`Insert`](insert) | 在清單的指定位置插入 CSV 格式的複本。 |
| [`Remove`](remove) | 從清單中移除 CSV 格式。 |
| [`Reset`](reset) | 將 CSV 格式的清單還原為預設值。 |

## 備註

只有將集合分配給 Editor 物件的 [`CsvList` 屬性](../editor/csv_list) 時 (例如 `editor.CsvList = csvs;`)，對集合所做的變更 (包括對其 `Csv` 物件屬性所做的變更) 才會被儲存。

## 範例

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

支援 EmEditor 19.4 或之後的版本。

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
