# 將 VBScript 巨集改寫為 JavaScript (教學)

Microsoft 已淘汰 VBScript，並計劃在將來的 Windows 版本中將其移除。EmEditor for Mac 無法執行 VBScript 巨集。如果您有副檔名為 `.vbee` 的巨集，可以用 JavaScript 重新撰寫。EmEditor 的物件、屬性和方法都是相同的。

此 VBScript 巨集會在每一行的前面加上編號：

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

以下是用 JavaScript 撰寫的相同巨集。請以副檔名 `.jsee` 儲存：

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

## 需要變更的內容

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

- **括號。** 方法一定要加上括號，即使沒有參數也一樣。屬性則不加括號。
- **大寫和小寫。** `Str` 和 `str` 在 VBScript 中相同，但在 JavaScript 中不同。
- **反斜線。** 字串中的每個 `\` 都要寫兩次。

## VBScript 的函式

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

如果使用者按一下 **取消**，`prompt` 會傳回空字串。

您也可以請 AI 改寫巨集。正式使用之前，請先用文件的複本檢查結果。
