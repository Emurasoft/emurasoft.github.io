# Filter 物件

此物件是篩選的一個條件。若要取得此物件，請使用 [`Filters` 集合](../filters/index)。另請參閱[篩選行 (教學)](../tutorial/tutorial_filter)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`Begin`](begin) | 指定要搜尋的文字的起始欄的索引 (邏輯字元數)。如果要從文字末尾開始計數並以 `End` 指定，請指定 0。要啟用此欄位，`Column` 必須是 -1。 |
| [`Column`](column) | 指定要搜尋的文字的欄的索引 (從 1 開始)。如果要搜尋整行，請指定 0；如果要以字元數透過 `Begin` 和 `End` 指定文字的開始和結尾，請指定 -1。 |
| [`Enabled`](enabled) | 指定表示物件是否啟用的旗標。 |
| [`End`](end) | 指定要搜尋的文字的末尾欄的索引 (邏輯字元數)。如果要搜尋剩餘的所有文字，請指定 0。要啟用此欄位，`Column` 必須是 -1。 |
| [`ExFlags`](exflags) | 指定旗標的組合。 |
| [`Flags`](flags) | 指定旗標的組合。 |
| [`Replace`](replace) | 指定要取代為的字串。 |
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
