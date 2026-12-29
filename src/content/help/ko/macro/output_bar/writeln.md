# writeln 메서드 (OutputBar 개체)

출력 모음에 문자열과 개행 문자를 추가합니다.

### \[JavaScript\]

```javascript
OutputBar.writeln( str );
```

### \[VBScript\]

```vbscript
OutputBar.writeln str
```

## 매개 변수

`str`

추가할 문자열을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 "apple"이 포함된 줄을 줄 번호와 함께 씁니다.

```javascript
OutputBar.Visible = true;
OutputBar.Clear();
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) >= 0 ) {
		OutputBar.writeln( y + ": " + document.GetLine( y ) );
	}
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
