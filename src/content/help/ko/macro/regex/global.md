# Global 속성 (Regex 개체)

`Find`가 마지막으로 일치한 위치부터 계속 검색할지, `Replace`가 일치하는 문자열을 모두 바꿀지를 설정하거나 검색합니다. 기본값은 false입니다.

### \[JavaScript\]

```javascript
b = reg.Global;
reg.Global = b;
```

### \[VBScript\]

```vbscript
b = reg.Global
reg.Global = b
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 줄에 있는 모든 숫자를 표시합니다. Global이 true이면 Find 메서드는 마지막으로 일치한 문자열의 끝에서 검색을 시작합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Global = true;
str = document.GetLine( 1 );
while( m = re.Find( str ) ) {
	alert( m.Item( 0 ).Value );
}
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
