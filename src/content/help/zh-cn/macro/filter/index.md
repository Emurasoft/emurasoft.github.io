# Filter 对象

此对象是筛选的一个条件。要获取此对象，请使用 [`Filters` 集合](../filters/index)。另请参阅[筛选行 (教程)](../tutorial/tutorial_filter)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Begin`](begin) | 指定在每行中要搜索的部分的第一个字符。行的第一个字符为 1。如果该值为 0，则只搜索每行末尾的若干个字符，[`End`](end) 为该字符数加 1。仅当 [`Column`](column) 属性为 -1 时使用。 |
| [`Column`](column) | 指定搜索的位置：CSV 的列号；0 表示整行；-1 表示 [`Begin`](begin) 和 [`End`](end) 属性之间的部分。 |
| [`Enabled`](enabled) | 指定此筛选是否处于打开状态。 |
| [`End`](end) | 指定在每行中要搜索的部分之后的那个字符；如果搜索到行末，则指定 0。该字符本身不会被搜索。仅当 [`Column`](column) 属性为 -1 时使用。 |
| [`ExFlags`](exflags) | 指定标志的组合。 |
| [`Flags`](flags) | 指定标志的组合。 |
| [`Replace`](replace) | 指定用来替换找到的字符串的新字符串。[`BatchReplace`](../selection/batch_replace) 和 [`BatchReplaceInFiles`](../editor/editor_batchreplaceinfiles) 方法使用此字符串。 |
| [`Value`](value) | 指定要搜索的字符串。 |

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。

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
