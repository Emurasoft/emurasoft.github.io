# Flags 属性 (Filter 对象)

指定下列值的组合。

|     |     |
| --- | --- |
| eeFindLogicalOr | 如果筛选有多个级别，则指定与上一级的逻辑或 (logical OR) 运算。 |
| eeFindNegative | 显示筛选工具栏并排除与指定字符串匹配的行。 |
| eeFindReplaceCase | 大小写需符合。 |
| eeFindReplaceEscSeq | 使用转义符。不能与 eeFindReplaceRegExp 合用。 |
| eeFindReplaceOnlyWord | 整个单词需匹配。 |
| eeFindReplaceRegExp | 使用正则表达式搜索字符串。不能与 eeFindReplaceEscSeq 合用。 |
| eeFindWholeString | 匹配整个字符串。 |

### \[JavaScript\]

```javascript
flags = item.Flags;
item.Flags = flags;
```

### \[VBScript\]

```vbscript
n = item.Flags
item.Flags = n
```

## 示例

### \[JavaScript\]

下面的示例使第一个筛选隐藏匹配的行，而不是显示这些行。

```javascript
fs = document.filters;
fs.Item( 1 ).Flags = fs.Item( 1 ).Flags | eeFindNegative;
document.filters = fs;
```

## 版本

支持 EmEditor Professional Version 16.0 或之后的版本。
