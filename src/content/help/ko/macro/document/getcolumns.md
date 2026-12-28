# GetColumns 메서드 (Document 개체)

CSV 모드에서 열의 수를 검색합니다. 문서가 CSV 모드가 아니면 이 메서드는 0을 반환합니다.

### \[JavaScript\]

```javascript
n = document.GetColumns();
```

### \[VBScript\]

```vbscript
n = document.GetColumns()
```

## 예시

### \[JavaScript\]

다음 예시는 줄 2의 모든 셀을 표시합니다.

```javascript
str = "";
nColumns = document.GetColumns();
for( i = 1; i <= nColumns; i++ ) {
	str += document.GetCell( 2, i, eeCellIncludeNone ) + "\r\n";
}
alert( str );
```

## 버전

EmEditor Professional 버전 14.7 이상에서 지원됩니다.
