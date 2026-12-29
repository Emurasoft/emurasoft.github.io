# HighlightItem 物件

此物件是一個要醒目提示的單字。若要取得此物件，請使用 [`HighlightList` 集合](../highlight_list/index)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Case`](case) | 指定是否僅在大小寫相符時醒目提示單字。 |
| [`Color`](color) | 指定醒目提示的顏色。 |
| [`InsideTag`](inside_tag) | 指定是否僅在標籤內醒目提示單字。 |
| [`Name`](name) | 指定要醒目提示的單字。 |
| [`RegExp`](reg_exp) | 指定單字是否為規則運算式。 |
| [`RightAll`](right_all) | 指定是否從單字一直醒目提示到視窗的右邊緣。 |
| [`RightSide`](right_side) | 指定是否從單字一直醒目提示到行尾。 |
| [`Word`](word) | 指定是否僅在整個單字相符時醒目提示。 |

## 範例

### \[JavaScript\]

以下範例會顯示目前組態中醒目提示的單字。

```javascript
list = document.Config.Highlight.List;
str = "";
for( i = 1; i <= list.Count; i++ ) {
	str += list.Item( i ).Name + " ";
}
alert( str );
```

## 版本

支援 EmEditor 7.00 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
case
color
inside_tag
name
reg_exp
right_all
right_side
word
```
