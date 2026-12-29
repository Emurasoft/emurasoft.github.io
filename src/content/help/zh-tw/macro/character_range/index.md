# CharacterRange 物件

此物件是模糊搜尋選項中的一個字元範圍或一個字串。若要取得此物件，請使用 [`CharacterRanges` 集合](../character_ranges/index)。

## 屬性

| 屬性 | 說明 |
| --- | --- |
| [`CharRange`](char_range) | 指定物件是字元範圍 (true) 還是字串 (false)。 |
| [`Enabled`](enabled) | 指定模糊比對是否使用此項目。 |
| [`Find`](find) | 如果物件是字串，指定要搜尋的字串。 |
| [`Max`](max) | 指定物件的最大字元。 |
| [`Min`](min) | 指定物件的最小字元。 |
| [`Properties`](properties) | 指定表示物件的 Unicode 指令碼和/或 Unicode 一般類別屬性的字串。 |
| [`TreatAs`](treat_as) | 指定用來代替指定範圍的字串。如果指定空字串，則在用於模糊比對時會忽略指定的範圍。 |

## 範例

### \[JavaScript\]

以下範例會顯示模糊比對選項的第一個項目。

```javascript
ranges = editor.FuzzyOptions.CharacterRanges;
if( ranges.Count > 0 ) {
	item = ranges.Item( 0 );
	if( item.CharRange ) {
		alert( item.Min + "-" + item.Max + " " + item.Properties + " = " + item.TreatAs );
	}
	else {
		alert( item.Find + " = " + item.TreatAs );
	}
}
```

## 版本

支援 EmEditor Professional Version 22.0 或之後的版本。

```{toctree}
:hidden:
:maxdepth: 1
char_range
enabled
find
max
min
properties
treat_as
```
