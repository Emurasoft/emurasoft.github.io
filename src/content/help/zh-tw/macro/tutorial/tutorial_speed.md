# 加快巨集的速度 (教學)

每次變更文件都需要時間，因為 EmEditor 會繪製視窗，並記住變更以供 **復原** 使用。如果巨集只變更文件幾次，速度就會很快。

下表是在一台電腦上，於 20,000 行中每一行的前面加上「- 」所需的時間：

| 方法 | 時間 |
| --- | --- |
| 移至每一行並插入文字 | 9.9 秒 |
| 同上，並設定 `Redraw = false` | 2.0 秒 |
| 使用 `GetLine` 讀取每一行，然後一次寫入全部文字 | 0.09 秒 |
| 使用 `document.Text` 讀取全部文字，然後一次寫入 | 0.02 秒 |
| 使用規則運算式取代 | 0.006 秒 |

## 只變更文件一次

1. 尋找能完成全部工作的方法，例如 [`Replace`](../selection/selection_replace)、[`Sort`](../document/sort)、[`DeleteDuplicates`](../document/delete_duplicates) 或 [`BatchReplace`](../selection/batch_replace)。
2. 如果沒有這樣的方法，請在變數中產生新的文字，然後一次寫入。請參閱[處理每一行 (教學)](tutorial_lines)。
3. 在 CSV 文件中，請使用 [`GetColumn`](../document/getcolumn) 和 [`SetColumn`](../document/setcolumn) 來代替 `GetCell` 和 `SetCell`。

## 如果需要多次變更

```javascript
Redraw = false;
CombineHistory = true;
for( y = document.GetLines(); y >= 1; y-- ) {
	if( document.GetLine( y ).indexOf( "TODO" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.Text = "* ";
	}
}
CombineHistory = false;
Redraw = true;
```

- [`Redraw`](../window/window_redraw) 可停止繪製視窗。請在最後將其設定為 true。
- [`CombineHistory`](../window/combine_history) 會將所有變更合併在一起，因此只要執行一次 **復原**，就能還原所有變更。
- [`DiscardUndo`](../window/discard_undo) 可在文件非常大時節省記憶體，但您無法復原變更。

迴圈從最後一行開始。即使巨集插入或刪除行，上方各行的行號也不會改變。
