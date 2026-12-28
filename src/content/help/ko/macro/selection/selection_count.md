# Count 속성 (Selection 개체)

현재 문서의 선택 영역 수를 검색합니다. 일반 선택 영역이 있더라도 다중 선택 모드가 아니면 이 속성은 항상 0을 반환합니다.

### \[JavaScript\]

```javascript
NumOfSelections = document.selection.Count;
```

### \[VBScript\]

```vbscript
NumOfSelections = document.selection.Count
```

## 예시

### \[JavaScript\]

다음 예시는 모든 "apple"을 선택하고 각 선택 영역의 줄 번호를 표시합니다.

```javascript
document.selection.Find( "apple", eeFindSelectAll );
str = "";
for( i = 1; i <= document.selection.Count; i++ ) {
	str += document.selection.GetTopPointY( eePosLogical, i ) + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 13 이상에서 지원됩니다.
