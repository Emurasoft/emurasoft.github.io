# Filter 物件

此物件是篩選的一個條件。若要取得此物件，請使用 [`Filters` 集合](../filters/index)。另請參閱[篩選行 (教學)](../tutorial/tutorial_filter)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Begin`](begin) | 指定每一行中要搜尋的部分的第一個字元。一行的第一個字元是 1。如果值為 0，則只搜尋每一行的最後幾個字元，此時 [`End`](end) 是這些字元的數目加 1。僅當 [`Column`](column) 屬性為 -1 時才會使用。 |
| [`Column`](column) | 指定要搜尋的位置：CSV 的欄號、表示整行的 0，或表示 [`Begin`](begin) 和 [`End`](end) 屬性之間部分的 -1。 |
| [`Enabled`](enabled) | 指定此篩選是否開啟。 |
| [`End`](end) | 指定每一行中要搜尋的部分之後的字元，如果要搜尋到行尾，則指定 0。不會搜尋該字元本身。僅當 [`Column`](column) 屬性為 -1 時才會使用。 |
| [`ExFlags`](exflags) | 指定旗標的組合。 |
| [`Flags`](flags) | 指定旗標的組合。 |
| [`Replace`](replace) | 指定用來取代找到字串的字串。[`BatchReplace`](../selection/batch_replace) 和 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 方法會使用此屬性。 |
| [`Value`](value) | 指定要搜尋的字串。 |

## 版本

支援 EmEditor Professional Version 16.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
begin
column
enabled
end
exflags
flags
replace
value
```
