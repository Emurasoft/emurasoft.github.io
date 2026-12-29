# ScrollProp オブジェクト

このオブジェクトには、構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の設定が含まれています。取得するには、[`Config` オブジェクト](../config/index)の [`Scroll`](../config/scroll) プロパティを使用します。設定を変更した後は、[`Save` メソッド](../config/save)を呼び出してください。

## プロパティ

| プロパティ | 説明 |
| --- | --- |
| [`DoubleLineScroll`](double_line_scroll) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[2行スクロール\] チェック ボックスに相当します。 |
| [`FastCursorMove`](fast_cursor_move) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[カーソル移動の高速化\] チェック ボックスに相当します。 |
| [`HalfPage`](half_page) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[半ページ スクロール\] チェック ボックスに相当します。 |
| [`HorizontalBar`](horizontal_bar) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[水平スクロール バー\] ドロップダウン リスト ボックスに相当します。 |
| [`HorizontalGrid`](horizontal_grid) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[水平グリッド\] チェック ボックスに相当します。 |
| [`HorizontalLine`](horizontal_line) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[水平罫線\] チェック ボックスに相当します。 |
| [`HorizontalPage`](horizontal_page) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[1頁の水平スクロールを常に有効\] チェック ボックスに相当します。 |
| [`MoveCursorScroll`](move_cursor_scroll) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[スクロールでカーソルも移動\] チェック ボックスに相当します。 |
| [`ShowOnlyActive`](show_only_active) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[アクティブ ペインの中だけバーを表示\] チェック ボックスに相当します。 |
| [`Smooth`](smooth) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[スムーズ スクロール\] チェック ボックスに相当します。 |
| [`SmoothSpeed`](smooth_speed) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[スムーズ スクロール\] スライダーに相当します。 |
| [`VerticalBar`](vertical_bar) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[垂直スクロール バー\] ドロップダウン リスト ボックスに相当します。 |
| [`VerticalLine`](vertical_line) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[垂直罫線\] チェック ボックスに相当します。 |
| [`VerticalPage`](vertical_page) | 構成のプロパティの [\[スクロール\] ページ](../../dlg/properties/scroll/index) の \[1頁の垂直スクロールを常に有効\] チェック ボックスに相当します。 |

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
