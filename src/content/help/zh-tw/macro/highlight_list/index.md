# HighlightList 集合

HighlightList 集合提供 [HighlightItem 物件](../highlight_item/index) 的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索項目總數。 |
| [`Item`](item) | 為指定索引檢索 [HighlightItem 物件](../highlight_item/index)。 |

## 方法

| 方法 | 說明 |
| --- | --- |
| [`Add`](add) | 新增一個項目。 |
| [`Remove`](remove) | 刪除一個項目。 |

## 範例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Highlight.List );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.Name );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Highlight.List
alert item.Name
Next
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
add
count
item
remove
```
