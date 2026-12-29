# VBScript のマクロを JavaScript に書き換える (チュートリアル)

VBScript は Microsoft により非推奨とされ、将来の Windows から削除される予定です。また、EmEditor for Mac では VBScript のマクロを実行できません。拡張子が `.vbee` のマクロがある場合は、JavaScript で書き直すことができます。EmEditor のオブジェクト、プロパティ、メソッドは同じです。

次の VBScript のマクロは、各行の先頭に番号を付けます。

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

同じマクロを JavaScript で書くと、次のようになります。拡張子 `.jsee` を付けて保存します。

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

## 書き換える部分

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
| `Sub A` と `Function A` | `function A() {` … `}` |
| `True`、`False` | `true`、`false` |
| `vbCrLf`、`vbTab` | `"\r\n"`、`"\t"` |
| `"C:\Test\a.txt"` | `"C:\\Test\\a.txt"` |
| `"say ""Hi"""` | `"say \"Hi\""` |

- **括弧。** メソッドには、パラメーターがない場合でも必ず括弧を付けます。プロパティには付けません。
- **大文字と小文字。** `Str` と `str` は、VBScript では同じですが、JavaScript では別のものです。
- **円記号 (バックスラッシュ)。** 文字列の中の `\` は、2 つ続けて書きます。

## VBScript の関数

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

ユーザーが \[キャンセル\] をクリックすると、`prompt` は空の文字列を返します。

AI にマクロの書き換えを依頼することもできます。書き換えたマクロは、使用する前に、文書のコピーで結果を確認してください。
