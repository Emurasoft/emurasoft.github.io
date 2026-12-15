# FontList 集合

FontList 集合提供 [FontItem 对象](../font_item/index) 的集合。

## 属性

|     |     |
| --- | --- |
| [`Count`](count) | 检索项目数量。 |
| [`Item`](item) | 为指定的索引检索 [FontItem 对象](../font_item/index)。 |

## 示例

### \[JavaScript\]

下面的示例将当前字体设置为 "Consolas"，15。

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

下面的示例检索并显示当前字体名称和大小。

```javascript
cfg = document.Config;
fontprop = cfg.Font;
displaylist = fontprop.DisplayList;
nCategory = document.FontCategory;
ft = displaylist.Item(nCategory + 1);
alert( ft.Name + ", " + ft.Size );
```

下面的示例检索每个字体类别的字体。

```javascript
list = new Enumerator( document.Config.Font.DisplayList );
for( ; !list.atEnd(); list.moveNext() ){
    item = list.item();
    alert( item.Name );
}
```

### \[VBScript\]

下面的示例检索每个字体类别的字体。

```vbscript
For Each item In document.Config.Font.DisplayList
    alert item.Name
Next
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
