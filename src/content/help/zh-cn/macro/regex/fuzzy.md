# Fuzzy 属性 (Regex 对象)

设置或检索模糊匹配标志。此特殊标志使用模糊匹配，并禁用正则表达式。你不能将模糊匹配与正则表达式结合使用。如果设置了此属性，会忽略 [`Engine`](engine) 和 [`SeparateCrLf`](separate_cr_lf) 属性。

### \[JavaScript\]

```javascript
b = reg.Fuzzy;
reg.Fuzzy = b;
```

### \[VBScript\]

```vbscript
b = reg.Fuzzy
reg.Fuzzy = b
```

## 示例

### \[JavaScript\]

下面的示例查找有拼写错误的单词。

```javascript
re = editor.regex;
re.Fuzzy = true;
re.Pattern = "banana";
m = re.Find( "one bannana" );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## 版本

支持 EmEditor Professional Version 22.0 或之后的版本。
