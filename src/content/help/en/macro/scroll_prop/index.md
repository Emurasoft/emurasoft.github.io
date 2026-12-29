# ScrollProp Object

This object has the settings of the [**Scroll** page](../../dlg/properties/scroll/index) of **Configuration Properties**. To get it, use the [`Scroll`](../config/scroll) property of the [`Config` object](../config/index). After you change the settings, call the [`Save` method](../config/save).

## Properties

| Property | Description |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | Corresponds to the **Double line scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`FastCursorMove`](fast_cursor_move) | Corresponds to the **Faster cursor movement** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`HalfPage`](half_page) | Corresponds to the **Scroll half page** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`HorizontalBar`](horizontal_bar) | Corresponds to the **Horizontal scroll bar** drop-down list box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`HorizontalGrid`](horizontal_grid) | Corresponds to the **Horizontal Grid** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`HorizontalLine`](horizontal_line) | Corresponds to the **Horizontal line** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`HorizontalPage`](horizontal_page) | Corresponds to the **Always enable one page horizontal scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`MoveCursorScroll`](move_cursor_scroll) | Corresponds to the **Move cursor by scrolling** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`ShowOnlyActive`](show_only_active) | Corresponds to the **Show scroll bars only in active pane** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`Smooth`](smooth) | Corresponds to the **Smooth scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`SmoothSpeed`](smooth_speed) | Corresponds to the **Smooth scroll** slider in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`VerticalBar`](vertical_bar) | Corresponds to the **Vertical scroll bar** drop-down list box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`VerticalLine`](vertical_line) | Corresponds to the **Vertical line** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |
| [`VerticalPage`](vertical_page) | Corresponds to the **Always enable one page vertical scroll** check box in the [**Scroll** page](../../dlg/properties/scroll/index) of Configuration Properties. |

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
