# Regex 对象

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Engine`](engine) | 设置或检索正则表达式引擎类型。 |
| [`ExFlags`](ex_flags) | 设置或检索扩展搜索标志。 |
| [`Flags`](flags) | 设置或检索搜索标志。 |
| [`Fuzzy`](fuzzy) | 设置或检索模糊匹配标志。 |
| [`Global`](global) | 设置或检索全局标志。 |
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
| [`Test`](test) | 测试正则表达式是否与指定字符串成功匹配。 |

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
