# PreviousBookmark 메서드 (Selection 개체)

문서에서 이전 책갈피로 이동합니다.

### \[JavaScript\]

```javascript
bFound = document.selection.PreviousBookmark();
```

### \[VBScript\]

```vbscript
bFound = document.selection.PreviousBookmark
```

## 반환 값

이전 책갈피를 찾으면 true를, 찾지 못하면 false를 반환합니다.

## 예시

### \[JavaScript\]

다음 예시는 이전 책갈피로 이동하고, 위에 책갈피가 없으면 마지막 책갈피로 이동합니다.

```javascript
if( !document.selection.PreviousBookmark() ) {
	document.selection.EndOfDocument();
	document.selection.PreviousBookmark();
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
