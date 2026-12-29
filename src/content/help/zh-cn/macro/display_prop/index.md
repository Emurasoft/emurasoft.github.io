# DisplayProp 对象

此对象包含配置属性的 [**显示**页面](../../dlg/properties/display/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Display`](../config/display) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 指定字符之间的间距，以像素为单位。 |
| [`ColorList`](color_list) | 为颜色列表检索 [`DisplayList` 集合](../display_list/index)。 |
| [`LineSpace`](line_space) | 指定行与行之间的间距，以行高的十分之一为单位。 |
| [`QuoteMarks`](quote_marks) | 指定引用行开头的字符，例如电子邮件中的 >。 |
| [`SearchColors`](search_colors) | 指定用不同颜色高亮显示最近搜索过的多少个字符串。 |
| [`SearchList`](search_list) | 为搜索颜色列表检索 [`DisplayList` 集合](../display_list/index)。 |

## 示例

### \[JavaScript\]

下面的示例更改行间距。

```javascript
cfg = document.Config;
cfg.Display.LineSpace = 4;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
character_space
color_list
line_space
quote_marks
search_colors
search_list
```
