# DisplayList 集合

DisplayList 集合提供 [DisplayItem 物件](../display_item/index) 的集合。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Count`](count) | 檢索項目的總數。 |
| [`Item`](item) | 為指定索引檢索 [DisplayItem 物件](../display_item/index)。 |

## 範例

### \[JavaScript\]

```javascript
list = new Enumerator( document.Config.Display.ColorList );
for( ; !list.atEnd(); list.moveNext() ){
item = list.item();
alert( item.TextColor );
}
```

### \[VBScript\]

```vbscript
For Each item In document.Config.Display.ColorList
alert item.TextColor
Next
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
