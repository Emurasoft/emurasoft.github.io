# BookmarkCount 속성 (Document 개체)

문서의 책갈피 수를 검색합니다.

### \[JavaScript\]

```javascript
n = document.BookmarkCount;
```

### \[VBScript\]

```vbscript
n = document.BookmarkCount
```

## 예시

### \[JavaScript\]

다음 예시는 현재 줄에 책갈피를 설정하고 책갈피의 수를 표시합니다.

```javascript
document.selection.SetBookmark();
alert( document.BookmarkCount );
```

## 버전

EmEditor Professional 버전 17.9 이상에서 지원됩니다.
