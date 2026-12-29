# CharacterRange 对象

此对象是模糊匹配选项中的一个字符范围或一个字符串。要获取此对象，请使用 [`CharacterRanges` 集合](../character_ranges/index)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`CharRange`](char_range) | 指定对象是字符范围 (true) 还是字符串 (false)。 |
| [`Enabled`](enabled) | 指定模糊匹配是否使用此项目。 |
| [`Find`](find) | 如果对象是字符串，则指定要搜索的字符串。 |
| [`Max`](max) | 指定对象的最大字符。 |
| [`Min`](min) | 指定对象的最小字符。 |
| [`Properties`](properties) | 指定表示对象的 Unicode 脚本和/或 Unicode 常规类别属性的字符串。 |
| [`TreatAs`](treat_as) | 指定用来代替指定范围的字符串。如果指定空字符串，则在用于模糊匹配时会忽略指定的范围。 |

## 示例

### \[JavaScript\]

下面的示例显示模糊匹配选项中的第一个项目。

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

支持 EmEditor Professional Version 22.0 或之后的版本。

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
