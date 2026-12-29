# DisplayProp 对象

此对象包含配置属性的 [**显示**页面](../../dlg/properties/display/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Display`](../config/display) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CharacterSpace`](character_space) | 与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **字符间距** 文本框相对应。 |
| [`ColorList`](color_list) | 为颜色列表检索 [`DisplayList` 集合](../display_list/index)。 |
| [`LineSpace`](line_space) | 与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **行间距** 文本框相对应。 |
| [`QuoteMarks`](quote_marks) | 与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **引用标记** 文本框相对应。 |
| [`SearchColors`](search_colors) | 与配置属性中的 [**显示** 页面](../../dlg/properties/display/index) 上的 **搜索高亮** 文本框相对应。 |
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
