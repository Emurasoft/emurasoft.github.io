# ScrollProp Object

This object has the settings of the [**Scroll** page](../../dlg/properties/scroll/index) of **Configuration Properties**. To get it, use the [`Scroll`](../config/scroll) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | Specifies whether the window scrolls two lines at a time. |
| [`FastCursorMove`](fast_cursor_move) | Specifies whether the cursor moves two characters or lines at a time while you hold down an arrow key. |
| [`HalfPage`](half_page) | Specifies whether the PageUp and PageDown keys scroll half a page. |
| [`HorizontalBar`](horizontal_bar) | Specifies when the horizontal scroll bar is shown. |
| [`HorizontalGrid`](horizontal_grid) | Specifies whether a horizontal line is shown under each line. |
| [`HorizontalLine`](horizontal_line) | Specifies whether a horizontal line is shown at the line of the cursor. |
| [`HorizontalPage`](horizontal_page) | Specifies whether you can always scroll one page to the right, even if the lines are short. |
| [`MoveCursorScroll`](move_cursor_scroll) | Specifies whether the cursor moves when you scroll. |
| [`ShowOnlyActive`](show_only_active) | Specifies whether only the active pane of a split window has scroll bars. |
| [`Smooth`](smooth) | Specifies whether the window scrolls smoothly. |
| [`SmoothSpeed`](smooth_speed) | Specifies the speed of smooth scrolling. |
| [`VerticalBar`](vertical_bar) | Specifies when the vertical scroll bar is shown. |
| [`VerticalLine`](vertical_line) | Specifies whether a vertical line is shown at the column of the cursor. |
| [`VerticalPage`](vertical_page) | Specifies whether you can always scroll one page down after the last line. |

## Examples

### \[JavaScript\]

The following example turns on smooth scrolling.

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## Version

Supported on EmEditor Professional Version 7.00 or later.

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
