# Item 속성 (CharacterRanges 컬렉션)

지정된 인덱스의 [`CharacterRange` 개체](../character_range/index)를 검색합니다.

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

항목의 인덱스를 0부터 시작하는 정수로 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 유사 일치에서 다른 문자열로 취급하는 문자열의 목록을 출력 모음에 표시합니다.

```javascript
OutputBar.Visible = true;
ranges = editor.FuzzyOptions.CharacterRanges;
for( i = 0; i < ranges.Count; i++ ) {
	item = ranges.Item( i );
	if( !item.CharRange ) {
		OutputBar.writeln( item.Find + " = " + item.TreatAs );
	}
}
```

## 버전

EmEditor Professional 버전 22.0 이상에서 지원됩니다.
