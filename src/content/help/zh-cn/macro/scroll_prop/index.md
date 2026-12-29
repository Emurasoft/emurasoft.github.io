# ScrollProp 对象

此对象包含配置属性的 [**滚动**页面](../../dlg/properties/scroll/index)中的设置。要获取此对象，请使用 [`Config` 对象](../config/index)的 [`Scroll`](../config/scroll) 属性。更改设置后，请调用 [`Save` 方法](../config/save)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 指定是否每次滚动两行。 |
| [`FastCursorMove`](fast_cursor_move) | 指定是否在按住箭头键时，让光标每次移动两个字符或两行。 |
| [`HalfPage`](half_page) | 指定是否在按 PageUp 和 PageDown 键时滚动半页。 |
| [`HorizontalBar`](horizontal_bar) | 指定何时显示水平滚动条。 |
| [`HorizontalGrid`](horizontal_grid) | 指定是否在每行下方显示水平线。 |
| [`HorizontalLine`](horizontal_line) | 指定是否在光标所在行显示水平线。 |
| [`HorizontalPage`](horizontal_page) | 指定是否始终允许向右滚动一页，即使行很短。 |
| [`MoveCursorScroll`](move_cursor_scroll) | 指定是否在滚动时移动光标。 |
| [`ShowOnlyActive`](show_only_active) | 指定是否只在拆分窗口的活动窗格中显示滚动条。 |
| [`Smooth`](smooth) | 指定是否平滑滚动窗口。 |
| [`SmoothSpeed`](smooth_speed) | 指定平滑滚动的速度。 |
| [`VerticalBar`](vertical_bar) | 指定何时显示垂直滚动条。 |
| [`VerticalLine`](vertical_line) | 指定是否在光标所在列显示垂直线。 |
| [`VerticalPage`](vertical_page) | 指定是否始终允许在最后一行之后继续向下滚动一页。 |

## 示例

### \[JavaScript\]

下面的示例打开平滑滚动。

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
double_line_scroll
fast_cursor_move
half_page
horizontal_bar
horizontal_grid
horizontal_line
horizontal_page
move_cursor_scroll
show_only_active
smooth
smooth_speed
vertical_bar
vertical_line
vertical_page
```
