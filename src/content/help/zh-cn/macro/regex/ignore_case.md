# IgnoreCase 属性 (Regex 对象)

设置或检索正则表达式是否忽略大小写。

### \[JavaScript\]

```javascript
b = reg.IgnoreCase;
reg.IgnoreCase = b;
```

### \[VBScript\]

```vbscript
b = reg.IgnoreCase
reg.IgnoreCase = b
```

## 示例

### \[JavaScript\]

下面的示例显示 true，因为忽略了字母的大小写。

```javascript
re = editor.regex;
re.Pattern = "Apple";
re.IgnoreCase = true;
alert( re.Test( "apple" ) );
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
