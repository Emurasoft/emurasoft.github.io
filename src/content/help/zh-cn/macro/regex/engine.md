# Engine 属性 (Regex 对象)

设置或检索正则表达式引擎类型。

该值必须是下列值之一。

|     |     |
| --- | --- |
| 0 | 使用默认正则表达式引擎。 |
| eeExFindRegexBoost | 把 Boost.Regex 作为正则表达式引擎。 |
| eeExFindRegexOnigmo | 把 Onigmo 作为正则表达式引擎，Ruby 语法。 |
| eeExFindRegexOnigmoPerl | 使用 Onigmo 作为正则表达式引擎，Perl 语法。 |

### \[JavaScript\]

```javascript
n = reg.Engine;
reg.Engine = n;
```

### \[VBScript\]

```vbscript
n = reg.Engine
reg.Engine = n
```

## 示例

### \[JavaScript\]

下面的示例使用只有 Onigmo 引擎才有的功能：\h 匹配一个十六进制数字。

```javascript
re = editor.regex;
re.Engine = eeExFindRegexOnigmo;
re.Pattern = "\\h+";
alert( re.Find( "xyz 1F4" ).Item( 0 ).Value );
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
