# NextBookmark 메서드 (Selection 개체)

문서에서 다음 책갈피로 이동합니다.

### \[JavaScript\]

```javascript
bFound = document.selection.NextBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.NextBookmark
```

## 반환 값

다음 책갈피를 찾으면 true를, 찾지 못하면 false를 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 다음 책갈피로 이동하고, 책갈피가 더 이상 없으면 메시지를 표시합니다.

```javascript
if( !document.selection.NextBookmark() ) {
	alert( "No more bookmarks" );
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
