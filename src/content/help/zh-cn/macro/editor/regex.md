# regex 属性 (Editor 对象)

检索 [`Regex` 对象](../regex/index)。

### \[JavaScript\]

```javascript
reg = editor.regex;
```

### \[VBScript\]

```vbscript
Set reg = editor.regex
```

## 示例

### \[JavaScript\]

下面的示例显示第一行中的第一个数字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
