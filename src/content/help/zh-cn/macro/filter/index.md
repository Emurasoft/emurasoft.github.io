# Filter 对象

此对象是筛选的一个条件。要获取此对象，请使用 [`Filters` 集合](../filters/index)。另请参阅[筛选行 (教程)](../tutorial/tutorial_filter)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Begin`](begin) | 指定要搜索的文本的起始列的索引 (逻辑字符数)。如果要从文本末尾开始计数并以 `End` 指定，请指定 0。要启用此字段，`Column` 必须是 -1。 |
| [`Column`](column) | 指定要搜索的文本的列的索引 (从 1 开始)。如果要搜索整行，请指定 0；如果要以字符数通过 `Begin` 和 `End` 指定文本的开始和结尾，请指定 -1。 |
| [`Enabled`](enabled) | 指定表示对象是否启用的标志。 |
| [`End`](end) | 指定要搜索的文本的末尾列的索引 (逻辑字符数)。如果要搜索剩余的所有文本，请指定 0。要启用此字段，`Column` 必须是 -1。 |
| [`ExFlags`](exflags) | 指定标志的组合。 |
| [`Flags`](flags) | 指定标志的组合。 |
| [`Replace`](replace) | 指定要替换为的字符串。 |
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
