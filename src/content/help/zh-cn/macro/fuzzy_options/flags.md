# Flags 属性 (FuzzyOptions 对象)

设置或检索模糊匹配的选项。

该值必须为零或以下值的组合。

|     |     |
| --- | --- |
| eeFuzzyIgnoreCombining | 忽略组合字符，例如变音符号、dakuten（日文中的浊点）和 handakuten（日文中的半浊点）。 |
| eeFuzzyIgnoreEmoji | 忽略表情符号（emoji）序列。 |
| eeFuzzyIgnoreKanaSize | 忽略大假名和小假名之间的区别。 |
| eeFuzzyIgnoreKanaType | 忽略平假名与片假名字符之间的区别。 |
| eeFuzzyIgnoreVS | 忽略变体选择符。 |
| eeFuzzyMatchSimilar | 在 [Percent](percent) 和 [MaxEditDistance](max_edit_distance) 属性的限制范围内匹配相似的字符串。此标志默认已设置。 |
| eeFuzzyIgnoreWidth | 忽略半角和全角字符的区别。全角形式是中文和日文脚本中使用的独特格式。 |

### \[JavaScript\]

```javascript
n = obj.Flags;
obj.Flags = n;
```

### \[VBScript\]

```vbscript
n = obj.Flags
obj.Flags = n
```

## 示例

### \[JavaScript\]

下面的示例使模糊匹配忽略重音符号和其他附加符号。

```javascript
fz = editor.FuzzyOptions;
fz.Flags = fz.Flags | eeFuzzyIgnoreCombining;
fz.Save();
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
