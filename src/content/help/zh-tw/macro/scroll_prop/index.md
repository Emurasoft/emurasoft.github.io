# ScrollProp 物件

此物件包含 **組態屬性** 中 [**捲動**頁面](../../dlg/properties/scroll/index) 的設定。若要取得此物件，請使用 [`Config` 物件](../config/index)的 [`Scroll`](../config/scroll) 屬性。變更設定之後，請呼叫 [`Save` 方法](../config/save)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **每次捲動兩行** 核取方塊相對應。 |
| [`FastCursorMove`](fast_cursor_move) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **加快移動游標** 核取方塊相對應。 |
| [`HalfPage`](half_page) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **捲動半頁** 核取方塊相對應。 |
| [`HorizontalBar`](horizontal_bar) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **水平捲軸** 下拉清單方塊相對應。 |
| [`HorizontalGrid`](horizontal_grid) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **水平格線** 核取方塊相對應。 |
| [`HorizontalLine`](horizontal_line) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **水平線** 核取方塊相對應。 |
| [`HorizontalPage`](horizontal_page) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **總是允許1頁水平捲動** 核取方塊相對應。 |
| [`MoveCursorScroll`](move_cursor_scroll) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **透過捲動來移動游標** 核取方塊相對應。 |
| [`ShowOnlyActive`](show_only_active) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **只在現用窗格中顯示捲軸** 核取方塊相對應。 |
| [`Smooth`](smooth) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **平滑捲動** 核取方塊相對應。 |
| [`SmoothSpeed`](smooth_speed) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **平滑捲動** 滑桿 相對應。 |
| [`VerticalBar`](vertical_bar) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **垂直捲軸** 下拉清單方塊相對應。 |
| [`VerticalLine`](vertical_line) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **垂直線** 核取方塊相對應。 |
| [`VerticalPage`](vertical_page) | 與組態屬性中 [**捲動** 頁面](../../dlg/properties/scroll/index) 上的 **總是允許1頁垂直捲動** 核取方塊相對應。 |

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
