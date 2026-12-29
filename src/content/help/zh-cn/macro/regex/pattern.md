# Pattern 属性 (Regex 对象)

设置或检索正则表达式模式。

### \[JavaScript\]

```javascript
s = reg.Pattern;
reg.Pattern = s;
```

### \[VBScript\]

```vbscript
s = reg.Pattern
reg.Pattern = s
```

## 示例

### \[JavaScript\]

下面的示例在第一行包含数字时显示一条消息。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
if( re.Find( document.GetLine( 1 ) ) ) {
	alert( "The line contains a number." );
}
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
