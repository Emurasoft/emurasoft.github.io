# writeln 方法 (OutputBar 对象)

追加一个字符串和一个新行到输出栏上。

### \[JavaScript\]

```javascript
OutputBar.writeln( str );
```

### \[VBScript\]

```vbscript
OutputBar.writeln str
```

## 参数

`str`

指定要追加的字符串。

## 示例

### \[JavaScript\]

下面的示例写入包含 "apple" 的行及其行号。

```javascript
OutputBar.Visible = true;
OutputBar.Clear();
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) >= 0 ) {
		OutputBar.writeln( y + ": " + document.GetLine( y ) );
	}
}
```

## 版本

支持 EmEditor 7.00 或之后的版本。
