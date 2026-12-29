# PrintProp 对象

此对象包含配置属性的 [**打印**页面](../../dlg/properties/print/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Print`](../config/print) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`DrawSeparatingLines`](draw_separating_lines) | 指定是否用线条将页眉和页脚与文本分隔开。 |
| [`Footer`](footer) | 指定每个打印页底部的文本。 |
| [`Header`](header) | 指定每个打印页顶部的文本。 |
| [`IgnoreColor`](ignore_color) | 指定是否在打印时忽略文本的颜色和下划线。 |
| [`LineSpace`](line_space) | 指定打印时行与行之间的间距，以行高的十分之一为单位。 |
| [`ShowLineNumbers`](show_line_numbers) | 指定是否打印行号。 |
| [`WrapPage`](wrap_page) | 指定是否在打印时按纸张宽度换行。 |

## 示例

### \[JavaScript\]

下面的示例打印行号。

```javascript
cfg = document.Config;
cfg.Print.ShowLineNumbers = true;
cfg.Save();
```

## 版本

支持 EmEditor Professional Version 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
draw_separating_lines
footer
header
ignore_color
line_space
show_line_numbers
wrap_page
```
