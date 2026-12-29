# Pattern 속성 (Regex 개체)

정규식 패턴을 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
s = reg.Pattern;
reg.Pattern = s;
```

### \[VBScript\]

```vbscript
s = reg.Pattern
reg.Pattern = s
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 줄에 숫자가 있으면 메시지를 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
if( re.Find( document.GetLine( 1 ) ) ) {
	alert( "The line contains a number." );
}
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
