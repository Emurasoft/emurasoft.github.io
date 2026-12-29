# 将 VBScript 宏改写为 JavaScript (教程)

Microsoft 已弃用 VBScript，并计划在将来的 Windows 版本中将其移除。EmEditor for Mac 不能运行 VBScript 宏。如果你有扩展名为 `.vbee` 的宏，可以用 JavaScript 重新编写。EmEditor 的对象、属性和方法都是相同的。

下面的 VBScript 宏在每一行的前面加上编号：

```vbscript
Dim y, str
document.selection.StartOfDocument
For y = 1 To document.GetLines
	str = document.GetLine( y )
	If str <> "" Then
		document.selection.SetActivePoint eePosLogical, 1, y
		document.write y & ". "
	End If
Next
```

下面是用 JavaScript 编写的同一个宏。请以 `.jsee` 扩展名保存：

```javascript
var y, str;
document.selection.StartOfDocument();
for( y = 1; y <= document.GetLines(); y++ ) {
	str = document.GetLine( y );
	if( str != "" ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.write( y + ". " );
	}
}
```

## 需要更改的内容

| VBScript | JavaScript |
| --- | --- |
| `' comment` | `// comment` |
| `Dim x` | `var x;` |
| `document.selection.Copy` | `document.selection.Copy();` |
| `document.write "a"` | `document.write( "a" );` |
| `"a" & "b"` | `"a" + "b"` |
| `eeFindNext Or eeFindReplaceCase` | `eeFindNext \| eeFindReplaceCase` |
| `If a = 1 Then` … `End If` | `if( a == 1 ) {` … `}` |
| `a <> b` | `a != b` |
| `a And b`、`a Or b`、`Not a` | `a && b`、`a \|\| b`、`!a` |
| `For i = 1 To 5` … `Next` | `for( i = 1; i <= 5; i++ ) {` … `}` |
| `Do While a` … `Loop` | `while( a ) {` … `}` |
| `Set x = document.selection` | `x = document.selection;` |
| `x Is Nothing` | `x == null` |
| `Sub A` 和 `Function A` | `function A() {` … `}` |
| `True`、`False` | `true`、`false` |
| `vbCrLf`、`vbTab` | `"\r\n"`、`"\t"` |
| `"C:\Test\a.txt"` | `"C:\\Test\\a.txt"` |
| `"say ""Hi"""` | `"say \"Hi\""` |

- **括号。** 即使没有参数，方法也必须带括号。属性不带括号。
- **大写和小写。** `Str` 和 `str` 在 VBScript 中是相同的，但在 JavaScript 中是不同的。
- **反斜杠。** 字符串中的每个 `\` 都要写两次。

## VBScript 的函数

| VBScript | JavaScript |
| --- | --- |
| `Len( s )` | `s.length` |
| `Left( s, 3 )` | `s.substr( 0, 3 )` |
| `Mid( s, 2, 3 )` | `s.substr( 1, 3 )` |
| `Right( s, 3 )` | `s.slice( -3 )` |
| `InStr( s, "a" )` | `s.indexOf( "a" ) + 1` |
| `Replace( s, "a", "b" )` | `s.split( "a" ).join( "b" )` |
| `UCase( s )`、`LCase( s )` | `s.toUpperCase()`、`s.toLowerCase()` |
| `Trim( s )` | `s.replace( /^ +\| +$/g, "" )` |
| `Split( s, "," )` | `s.split( "," )` |
| `UBound( a )` | `a.length - 1` |
| `CInt( s )`、`CStr( n )` | `parseInt( s, 10 )`、`String( n )` |
| `Chr( 65 )`、`Asc( "A" )` | `String.fromCharCode( 65 )`、`"A".charCodeAt( 0 )` |
| `MsgBox "a"` | `alert( "a" );` |
| `InputBox( "a" )` | `prompt( "a", "" )` |
| `CreateObject( "..." )` | `new ActiveXObject( "..." )` |

如果用户点击 **取消**，`prompt` 会返回空字符串。

你也可以让 AI 改写宏。使用之前，请先用文档的副本检查结果。
