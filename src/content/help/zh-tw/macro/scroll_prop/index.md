# ScrollProp 物件

此物件包含 **組態屬性** 中 [**捲動**頁面](../../dlg/properties/scroll/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Scroll`](../config/scroll) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 指定視窗是否每次捲動兩行。 |
| [`FastCursorMove`](fast_cursor_move) | 指定按住方向鍵時，游標是否每次移動兩個字元或兩行。 |
| [`HalfPage`](half_page) | 指定按 PageUp 和 PageDown 鍵時是否捲動半頁。 |
| [`HorizontalBar`](horizontal_bar) | 指定何時顯示水平捲軸。 |
| [`HorizontalGrid`](horizontal_grid) | 指定是否在每一行的下方顯示水平線。 |
| [`HorizontalLine`](horizontal_line) | 指定是否在游標所在的行顯示水平線。 |
| [`HorizontalPage`](horizontal_page) | 指定是否一律能向右捲動一頁，即使每一行都很短。 |
| [`MoveCursorScroll`](move_cursor_scroll) | 指定是否在捲動時移動游標。 |
| [`ShowOnlyActive`](show_only_active) | 指定是否只在分割視窗的現用窗格中顯示捲軸。 |
| [`Smooth`](smooth) | 指定視窗是否平滑捲動。 |
| [`SmoothSpeed`](smooth_speed) | 指定平滑捲動的速度。 |
| [`VerticalBar`](vertical_bar) | 指定何時顯示垂直捲軸。 |
| [`VerticalLine`](vertical_line) | 指定是否在游標所在的欄顯示垂直線。 |
| [`VerticalPage`](vertical_page) | 指定是否一律能從最後一行再向下捲動一頁。 |

## 範例

### \[JavaScript\]

以下範例會開啟平滑捲動。

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## 版本

支援 EmEditor 7.00 或之後的版本。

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
