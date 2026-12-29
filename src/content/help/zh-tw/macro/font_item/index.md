# FontItem 物件

此物件是一個字型類別（例如日文）的字型。若要取得此物件，請使用 [`FontList` 集合](../font_list/index)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Bold`](bold) | 指定字型是否為粗體。 |
| [`Italic`](italic) | 指定字型是否為斜體。 |
| [`Name`](name) | 指定字型的名稱，例如 "Consolas"。 |
| [`Script`](script) | 指定字型的字元集。 |
| [`Size`](size) | 以點數 (pt) 指定字型大小。可以使用半點，例如 10.5。 |

## 範例

### \[JavaScript\]

以下範例會顯示目前組態的標準字型名稱和大小。

```javascript
ft = document.Config.Font.DisplayList.Item( eeFontNormal );
alert( ft.Name + ", " + ft.Size );
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
bold
italic
name
script
size
```
