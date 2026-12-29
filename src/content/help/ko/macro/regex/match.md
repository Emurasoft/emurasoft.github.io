# match 속성 (Regex 개체)

[`Find`](find) 또는 [`Replace`](replace) 메서드로 찾은 마지막 일치 항목의 [`Matches` 컬렉션](../matches/index)을 검색합니다. 일치 항목이 없으면 이 속성은 null을 반환합니다.

### \[JavaScript\]

```javascript
matches = reg.match;
```

### \[VBScript\]

```vbscript
Set matches = reg.match
```

## 예시

### \[JavaScript\]

다음 예시는 Find 메서드를 실행한 다음 일치한 문자열을 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "\\d+";
re.Find( "apple 10" );
if( re.match ) {
	alert( re.match.Item( 0 ).Value );
}
```
