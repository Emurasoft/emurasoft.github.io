# FontList 集合

FontList 集合提供 [FontItem 對象](../font_item/index) 的集合。

## 屬性

|     |     |
| --- | --- |
| [`Count`](count) | 檢索項目數量。 |
| [`Item`](item) | 為指定的索引檢索 [FontItem 對象](../font_item/index)。 |

## 示例

### \[JavaScript\]

下面的示例把目前的字型設定為 "Consolas"，15。

```javascript
cfg = document.Config;
fontprop = cfg.Font;
displaylist = fontprop.DisplayList;
nCategory = document.FontCategory;
ft = displaylist.Item(nCategory + 1);
ft.Name = "Consolas";
ft.Size = 15;
ft.Bold = false;
ft.Italic = false;
cfg.Save();
```

下面的示例檢索並顯示目前的字型名稱和大小。

```javascript
cfg = document.Config;
fontprop = cfg.Font;
displaylist = fontprop.DisplayList;
nCategory = document.FontCategory;
ft = displaylist.Item(nCategory + 1);
alert( ft.Name + ", " + ft.Size );
```

下面的示例檢索每個字型類別的字型。

```javascript
list = new Enumerator( document.Config.Font.DisplayList );
for( ; !list.atEnd(); list.moveNext() ){
    item = list.item();
    alert( item.Name );
}
```

### \[VBScript\]

下面的示例檢索每個字型類別的字型。

```vbscript
For Each item In document.Config.Font.DisplayList
    alert item.Name
Next
```

## 版本

支持 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
