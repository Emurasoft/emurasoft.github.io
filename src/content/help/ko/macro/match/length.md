# Length 속성 (Match 개체)

일치한 문자열의 전체 길이를 포함하는 읽기 전용 값입니다.

### \[JavaScript\]

```javascript
l = m.Length;
```

### \[VBScript\]

```vbscript
l = m.Length
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 줄의 첫 번째 숫자를 선택합니다.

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

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
