# Filters 集合

Filters 集合提供 [Filter 物件](../filter/index) 的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索項目的數目。 |
| [`Item`](item) | 為指定的索引檢索 [Filter 物件](../filter/index)。 |
| [`VisibleLinesAbove`](visible_lines_above) | 指定符合行以上可見行的行數。 |
| [`VisibleLinesBelow`](visible_lines_below) | 指定符合行以下可見行的行數。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 將篩選新增到清單的結尾。 |
| [`AddFind`](add_find) | 新增要搜尋的字串，以便將集合用於 `BatchFind` 或 `BatchFindInFiles` 方法。 |
| [`AddReplace`](add_replace) | 新增一組要搜尋的字串和新的字串，以便將集合用於 `BatchReplace` 或 `BatchReplaceInFiles` 方法。 |
| [`Clear`](clear) | 刪除集合中的所有項目。 |
| [`Export`](export) | 匯出集合到 TSV 檔案中。 |
| [`Import`](import) | 匯入一個 TSV 檔案到集合中。 |
| [`Remove`](remove) | 從清單中移除篩選。 |

## 範例

### \[JavaScript\]

```javascript
list = new Enumerator( document.filters );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Value );
}
```

### \[VBScript\]

```vbscript
For Each item In document.filters
alert item.Value
Next
```

## 版本

支援 EmEditor 16.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
add_find
add_replace
clear
count
export
import
item
remove
visible_lines_above
visible_lines_below
```
