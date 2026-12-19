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
| [`Add`](add) | 新增一個項目。 |
| [`AddFind`](add_find) | 新增一個要搜尋的項目。 |
| [`AddReplace`](add_replace) | 新增一個要取代的項目。 |
| [`Clear`](clear) | 刪除集合中的所有項目。 |
| [`Export`](export) | 匯出集合到 TSV 檔案中。 |
| [`Import`](import) | 匯入一個 TSV 檔案到集合中。 |
| [`Remove`](remove) | 刪除一個項目。 |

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
