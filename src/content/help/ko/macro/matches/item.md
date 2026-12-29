# Item 속성 (Matches 컬렉션)

지정된 인덱스의 [Match 개체](../match/index)를 검색합니다.

### \[JavaScript\]

```javascript
item = list.Item( Index );
```

### \[VBScript\]

```vbscript
Set item = list.Item( Index )
```

## 매개 변수

`Index`

항목의 인덱스를 0부터 시작하는 정수로 지정합니다. Item(0)은 일치 항목 전체(역참조 0)를 반환하고, Item(1)은 역참조 1을 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 일치하는 문자열 전체를 표시한 다음 괄호로 묶은 각 부분을 표시합니다.

```javascript
re = editor.regex;
re.Pattern = "(\\w+) (\\d+)";
m = re.Find( document.GetLine( 1 ) );
for( i = 0; i < m.Count; i++ ) {
	alert( m.Item( i ).Value );
}
```

## 버전

EmEditor Professional 버전 15.9 이상에서 지원됩니다.
