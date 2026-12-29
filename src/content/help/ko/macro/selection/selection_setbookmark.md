# SetBookmark 메서드 (Selection 개체)

커서 위치에 책갈피를 설정합니다.

### \[JavaScript\]

```javascript
document.selection.SetBookmark();
```

### \[VBScript\]

```vbscript
document.selection.SetBookmark
```

## 예시

### \[JavaScript\]

다음 예시는 "apple"이 포함된 각 줄에 책갈피를 설정합니다.

```javascript
for( y = 1; y <= document.GetLines(); y++ ) {
	if( document.GetLine( y ).indexOf( "apple" ) != -1 ) {
		document.selection.SetActivePoint( eePosLogical, 1, y );
		document.selection.SetBookmark();
	}
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
