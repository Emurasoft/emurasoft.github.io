# Global 属性 (Regex 对象)

设置或检索 `Find` 是否从上一个匹配项之后继续查找，以及 `Replace` 是否替换所有匹配项。默认值为 false。

### \[JavaScript\]

```javascript
b = reg.Global;
reg.Global = b;
```

### \[VBScript\]

```vbscript
b = reg.Global
reg.Global = b
```

## 示例

### \[JavaScript\]

下面的示例显示第一行中的所有数字。如果 Global 为 true，Find 方法会从上一个匹配项的末尾开始查找。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
str = document.GetLine( 1 );
while( m = re.Find( str ) ) {
	alert( m.Item( 0 ).Value );
}
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
