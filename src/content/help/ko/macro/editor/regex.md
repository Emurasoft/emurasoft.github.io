# regex 속성 (Editor 개체)

[`Regex` 개체](../regex/index)를 검색합니다.

### \[JavaScript\]

```javascript
reg = editor.regex;
```

### \[VBScript\]

```vbscript
Set reg = editor.regex
```

## 예시

### \[JavaScript\]

다음 예시는 첫 번째 줄에 있는 첫 번째 숫자를 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
m = re.Find( document.GetLine( 1 ) );
if( m ) {
	alert( m.Item( 0 ).Value );
}
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
