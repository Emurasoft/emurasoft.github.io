# DisplayItem 对象

此对象包含一个显示项目（例如所选文本）的颜色和样式。要获取此对象，请使用 [`DisplayList` 集合](../display_list/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`BackColor`](back_color) | 用 0 到 0xFFFFFF 的 RGB 值指定背景颜色。 |
| [`BackMode`](back_mode) | 指定背景使用该项目的颜色、默认颜色，还是不使用颜色。 |
| [`LineColor`](line_color) | 用 0 到 0xFFFFFF 的 RGB 值指定下划线的颜色。 |
| [`Style`](style) | 指定文本的样式，例如粗体或下划线。 |
| [`TextColor`](text_color) | 用 0 到 0xFFFFFF 的 RGB 值指定文本的颜色。 |
| [`TextMode`](text_mode) | 指定文本使用该项目的颜色、默认颜色，还是不使用自己的颜色。 |

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
back_color
back_mode
line_color
style
text_color
text_mode
```
