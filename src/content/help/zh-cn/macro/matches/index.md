# Matches 集合

Matches 集合提供表示正则表达式搜索结果的 [Match 对象](../match/index) 的集合。该集合的第一项是整个匹配项 (向后引用 0)，其后是子匹配项 (向后引用 1, 2, 3, ...)。

## 属性

| 属性 | 说明 |
| --- | --- |
| [`Count`](count) | 检索项目的总数，包括整个匹配项以及各个括号中的部分。 |
| [`Item`](item) | 按指定索引检索 Match 对象。Item(0) 返回完全匹配项 (向后引用 0), Item(1) 返回向后引用 1。 |

## 示例

### \[JavaScript\]

下面的示例将日期拆分为各个部分。

```javascript
re = editor.regex;
re.Pattern = "(\\d+)-(\\d+)-(\\d+)";
m = re.Find( "2026-01-31" );
alert( "Year: " + m.Item( 1 ).Value + "\r\nMonth: " + m.Item( 2 ).Value + "\r\nDay: " + m.Item( 3 ).Value );
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。

```{toctree}
:hidden:
:maxdepth: 1
count
item
```
