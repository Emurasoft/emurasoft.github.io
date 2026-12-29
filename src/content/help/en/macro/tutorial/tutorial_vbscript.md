# Change a VBScript Macro to JavaScript (Tutorial)

Microsoft has deprecated VBScript and plans to remove it from a future version of Windows. EmEditor for Mac does not run VBScript macros. If you have a macro with the `.vbee` extension, you can write it again in JavaScript. The objects, properties, and methods of EmEditor are the same.

This VBScript macro puts a number before each line:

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

This is the same macro in JavaScript. Save it with the `.jsee` extension:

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

## What to Change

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
| `a And b`, `a Or b`, `Not a` | `a && b`, `a \|\| b`, `!a` |
| `For i = 1 To 5` … `Next` | `for( i = 1; i <= 5; i++ ) {` … `}` |
| `Do While a` … `Loop` | `while( a ) {` … `}` |
| `Set x = document.selection` | `x = document.selection;` |
| `x Is Nothing` | `x == null` |
| `Sub A` and `Function A` | `function A() {` … `}` |
| `True`, `False` | `true`, `false` |
| `vbCrLf`, `vbTab` | `"\r\n"`, `"\t"` |
| `"C:\Test\a.txt"` | `"C:\\Test\\a.txt"` |
| `"say ""Hi"""` | `"say \"Hi\""` |

- **Parentheses.** A method always needs parentheses, even without parameters. A property has none.
- **Upper case and lower case.** `Str` and `str` are the same in VBScript, but different in JavaScript.
- **Backslashes.** Write each `\` in a string twice.

## Functions of VBScript

| VBScript | JavaScript |
| --- | --- |
| `Len( s )` | `s.length` |
| `Left( s, 3 )` | `s.substr( 0, 3 )` |
| `Mid( s, 2, 3 )` | `s.substr( 1, 3 )` |
| `Right( s, 3 )` | `s.slice( -3 )` |
| `InStr( s, "a" )` | `s.indexOf( "a" ) + 1` |
| `Replace( s, "a", "b" )` | `s.split( "a" ).join( "b" )` |
| `UCase( s )`, `LCase( s )` | `s.toUpperCase()`, `s.toLowerCase()` |
| `Trim( s )` | `s.replace( /^ +\| +$/g, "" )` |
| `Split( s, "," )` | `s.split( "," )` |
| `UBound( a )` | `a.length - 1` |
| `CInt( s )`, `CStr( n )` | `parseInt( s, 10 )`, `String( n )` |
| `Chr( 65 )`, `Asc( "A" )` | `String.fromCharCode( 65 )`, `"A".charCodeAt( 0 )` |
| `MsgBox "a"` | `alert( "a" );` |
| `InputBox( "a" )` | `prompt( "a", "" )` |
| `CreateObject( "..." )` | `new ActiveXObject( "..." )` |

`prompt` returns an empty string if the user clicks **Cancel**.

You can also ask an AI to change the macro. Check the result with a copy of your document before you use it.
