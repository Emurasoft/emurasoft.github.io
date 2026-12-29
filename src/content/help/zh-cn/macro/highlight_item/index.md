# HighlightItem 对象

此对象是一个要高亮显示的单词。要获取此对象，请使用 [`HighlightList` 集合](../highlight_list/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Case`](case) | 指定是否仅在大小写匹配时高亮显示该单词。 |
| [`Color`](color) | 指定高亮的颜色。 |
| [`InsideTag`](inside_tag) | 指定是否仅在标签内高亮显示该单词。 |
| [`Name`](name) | 指定要高亮显示的单词。 |
| [`RegExp`](reg_exp) | 指定是否将该单词视为正则表达式。 |
| [`RightAll`](right_all) | 指定是否从该单词一直高亮显示到窗口的右边缘。 |
| [`RightSide`](right_side) | 指定是否从该单词一直高亮显示到行末。 |
| [`Word`](word) | 指定是否仅在匹配整个单词时高亮显示该单词。 |

## 示例

### \[JavaScript\]

下面的示例显示当前配置中高亮显示的单词。

```javascript
list = document.Config.Highlight.List;
str = "";
for( i = 1; i <= list.Count; i++ ) {
	str += list.Item( i ).Name + " ";
}
alert( str );
```

## 版本

支持 EmEditor 7.00 或之后的版本。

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
