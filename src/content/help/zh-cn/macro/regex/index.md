# Regex 对象

此对象使用 EmEditor 的正则表达式搜索字符串。要获取此对象，请使用 [`editor.regex`](../editor/regex)。另请参阅[收集或更改匹配的字符串 (教程)](../tutorial/tutorial_matches)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Engine`](engine) | 设置或检索正则表达式引擎类型。 |
| [`ExFlags`](ex_flags) | 设置或检索扩展搜索标志。 |
| [`Flags`](flags) | 设置或检索搜索标志。 |
| [`Fuzzy`](fuzzy) | 设置或检索模糊匹配标志。 |
| [`Global`](global) | 设置或检索 `Find` 是否从上一个匹配项之后继续查找，以及 `Replace` 是否替换所有匹配项。默认值为 false。 |
| [`IgnoreCase`](ignore_case) | 设置或检索正则表达式是否忽略大小写。 |
| [`match`](match) | 检索上次匹配的 Matches 集合。 |
| [`OnlyWord`](only_word) | 设置或检索正则表达式是否仅匹配整个单词。 |
| [`Pattern`](pattern) | 设置或检索正则表达式模式。 |
| [`SeparateCrLf`](separate_cr_lf) | 设置或检索正则表达式是否分开处理 CR 以及 LF。 |

## 方法

| 方法 | 说明 |
| --- | --- |
| [`Find`](find) | 在指定的字符串中搜索正则表达式，如果找到匹配，则返回 Matches 集合。 |
| [`Replace`](replace) | 在指定的字符串中搜索正则表达式，并替换为指定的字符串。 |
| [`Test`](test) | 测试整个字符串是否与正则表达式匹配。 |

## 示例

### \[JavaScript\]

下面的示例显示文档中的所有数字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
strText = document.Text;
str = "";
while( m = re.Find( strText ) ) {
	str += m.Item( 0 ).Value + "\r\n";
}
alert( str );
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
engine
ex_flags
find
flags
fuzzy
global
ignore_case
match
only_word
pattern
replace
separate_cr_lf
test
```
