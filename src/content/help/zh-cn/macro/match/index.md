# Match 对象

此对象是与正则表达式匹配的字符串。要获取此对象，请使用 [`Matches` 集合](../matches/index)，该集合由 `Regex` 对象的 [`Find` 方法](../regex/find)返回。另请参阅[收集或更改匹配的字符串 (教程)](../tutorial/tutorial_matches)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`FirstIndex`](first_index) | 一个只读值，表示匹配在原始字符串中的位置 (从零开始)。 |
| [`Length`](length) | 一个包含匹配字符串总长度的只读值。 |
| [`Value`](value) | 一个包含匹配值或文本的只读值。 |

## 示例

### \[JavaScript\]

下面的示例显示文档中的第一个数字，以及它在文本中的位置。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.Text );
if( m ) {
	alert( m.Item( 0 ).Value + ", " + m.Item( 0 ).FirstIndex );
}
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
first_index
length
value
```
