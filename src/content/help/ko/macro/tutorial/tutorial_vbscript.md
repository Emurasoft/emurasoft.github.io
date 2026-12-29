# VBScript 매크로를 JavaScript로 변경 (튜토리얼)

Microsoft는 VBScript를 더 이상 사용하지 않도록 지정했으며 이후 버전의 Windows에서 제거할 예정입니다. EmEditor for Mac은 VBScript 매크로를 실행하지 않습니다. 확장자가 `.vbee`인 매크로가 있으면 JavaScript로 다시 작성할 수 있습니다. EmEditor의 개체, 속성, 메서드는 같습니다.

다음 VBScript 매크로는 각 줄 앞에 번호를 넣습니다.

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

다음은 같은 매크로를 JavaScript로 작성한 것입니다. 확장자를 `.jsee`로 하여 저장합니다.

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

## 변경할 내용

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
| `Sub A` 및 `Function A` | `function A() {` … `}` |
| `True`, `False` | `true`, `false` |
| `vbCrLf`, `vbTab` | `"\r\n"`, `"\t"` |
| `"C:\Test\a.txt"` | `"C:\\Test\\a.txt"` |
| `"say ""Hi"""` | `"say \"Hi\""` |

- **괄호.** 메서드에는 매개 변수가 없어도 항상 괄호가 필요합니다. 속성에는 괄호를 쓰지 않습니다.
- **대문자와 소문자.** `Str`과 `str`은 VBScript에서는 같지만 JavaScript에서는 다릅니다.
- **백슬래시.** 문자열 안의 `\`는 두 번씩 씁니다.

## VBScript의 함수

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

사용자가 **취소**를 클릭하면 `prompt`는 빈 문자열을 반환합니다.

AI에게 매크로를 변경해 달라고 요청할 수도 있습니다. 사용하기 전에 문서의 복사본으로 결과를 확인하십시오.
