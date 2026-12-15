# Regex 对象

## 属性

|     |     |
| --- | --- |
| [`Engine`](engine) | 设置或检索正则表达式引擎类型。 |
| [`ExFlags`](ex_flags) | 设置或检索扩展搜索标志。 |
| [`Flags`](flags) | 设置或检索搜索标志。 |
| [`Fuzzy`](fuzzy) | 设置或检索模糊匹配标志。 |
| [`Global`](global) | 设置或检索全局标志。 |
| [`IgnoreCase`](ignore_case) | 设置或检索是否正则表达式忽略大小写。 |
| [`match`](match) | 检索上次匹配的 Matches 集合。 |
| [`OnlyWord`](only_word) | 设置或检索是否正则表达式仅匹配整个单词。 |
| [`Pattern`](pattern) | 设置或检索正则表达式模式。 |
| [`SeparateCrLf`](separate_cr_lf) | 设置或检索正则表达式是否分开处理 CR 以及 LF。 |

## 方法

|     |     |
| --- | --- |
| [`Find`](find) | 用正则表达式搜索指定的字符串并返回一个 Matches 集合如果发现匹配。 |
| [`Replace`](replace) | 用正则表达式搜索指定的字符串，并用指定的字符串替换。 |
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
