# ScrollProp オブジェクト

このオブジェクトには、構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Scroll`](../config/scroll) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | ウィンドウを 2 行ずつスクロールするかどうかを指定します。 |
| [`FastCursorMove`](fast_cursor_move) | 矢印キーを押したままにしている時に、カーソルを 2 文字または 2 行ずつ移動するかどうかを指定します。 |
| [`HalfPage`](half_page) | PageUp キーと PageDown キーで、半ページずつスクロールするかどうかを指定します。 |
| [`HorizontalBar`](horizontal_bar) | 水平スクロール バーをいつ表示するかを指定します。 |
| [`HorizontalGrid`](horizontal_grid) | 各行の下に横線を表示するかどうかを指定します。 |
| [`HorizontalLine`](horizontal_line) | カーソルのある行に横線を表示するかどうかを指定します。 |
| [`HorizontalPage`](horizontal_page) | 行が短い場合でも、常に右に 1 ページ分スクロールできるようにするかどうかを指定します。 |
| [`MoveCursorScroll`](move_cursor_scroll) | スクロールする時に、カーソルも移動するかどうかを指定します。 |
| [`ShowOnlyActive`](show_only_active) | ウィンドウが分割されている場合に、アクティブなペインにだけスクロール バーを表示するかどうかを指定します。 |
| [`Smooth`](smooth) | ウィンドウを滑らかにスクロールするかどうかを指定します。 |
| [`SmoothSpeed`](smooth_speed) | スムーズ スクロールの速度を指定します。 |
| [`VerticalBar`](vertical_bar) | 垂直スクロール バーをいつ表示するかを指定します。 |
| [`VerticalLine`](vertical_line) | カーソルのある桁に縦線を表示するかどうかを指定します。 |
| [`VerticalPage`](vertical_page) | 最後の行より下に、常に 1 ページ分スクロールできるようにするかどうかを指定します。 |

## 例

### \[JavaScript\]

次の例では、スムーズ スクロールをオンにします。

```javascript
cfg = document.Config;
cfg.Scroll.Smooth = true;
cfg.Save();
```

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。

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
