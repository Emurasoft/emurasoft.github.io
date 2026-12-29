# ExFlags 属性 (Filter 对象)

指定下列值的组合。

|     |     |
| --- | --- |
| eeExFindBookmarkedOnly | 仅匹配书签行。此标志不能与 eeExFindUnbookmarkedOnly 合用。 |
| eeExFindCrLf | 匹配换行符为 CR 和 LF 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindCrOnly | 匹配换行符仅是 CR 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindFuzzy | 使用模糊匹配。 |
| eeExFindLfOnly | 匹配换行符仅是 LF 的行。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindLinkFile | 指定 `Value` 属性是链接文件的文件路径，该链接文件包含多个用换行符分隔的搜索字符串。 |
| eeExFindMatchNL | 匹配指定的换行符。此标志应与 eeExFindCrLf，eeExFindCrOnly，eeExFindLfOnly，和/或 eeExFindNLOthers 合用。 |
| eeExFindNLOthers | 匹配没有换行符的行。这些行包括文件的最后一行和很长的行，这些行继续到下一行而没有换行符。此标志必须与 eeExFindMatchNL 合用。 |
| eeExFindNumberRange | 匹配 [数字范围表达式](../../howto/search/number_range_syntax)。此标志不能与 eeFindReplaceEscSeq 或 eeFindReplaceRegExp 合用。 |
| eeExFindUnbookmarkedOnly | 仅匹配未标示为书签的行。此标志不能与 eeExFindBookmarkedOnly 合用。 |
| eeExFilterBegin | 指定一个开始筛选。此标志不能与 eeExFilterEnd 合用。 |
| eeExFilterEnd | 指定一个结束筛选。此标志不能与 eeExFilterBegin 合用。 |

### \[JavaScript\]

```javascript
flags = item.ExFlags;
item.ExFlags = flags;
```

### \[VBScript\]

```vbscript
n = item.ExFlags
item.ExFlags = n
```

## 示例

### \[JavaScript\]

下面的示例只显示包含 20 或更大数字的行。

```javascript
fs = document.filters;
fs.Clear();
fs.Add( "[20,)", true );
fs.Item( 1 ).ExFlags = eeExFindNumberRange;
document.filters = fs;
```

## 版本

支持 EmEditor Professional 19.9 或之后的版本。
