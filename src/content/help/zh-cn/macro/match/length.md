# Length 属性 (Match 对象)

一个包含匹配字符串总长度的只读值。

### \[JavaScript\]

```javascript
l = m.Length;
```

### \[VBScript\]

```vbscript
l = m.Length
```

## 示例

### \[JavaScript\]

下面的示例选择第一行中的第一个数字。

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	x = m.Item( 0 ).FirstIndex + 1;
	document.selection.SetActivePoint( eePosLogical, x, 1 );
	document.selection.SetActivePoint( eePosLogical, x + m.Item( 0 ).Length, 1, true );
}
```

## 版本

支持 EmEditor Professional Version 15.9 或之后的版本。
