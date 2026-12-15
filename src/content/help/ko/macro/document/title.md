# Title 속성 (Document 개체)

문서의 제목을 검색하거나 설정합니다. 제목에는 줄 바꿈 문자(\\n 또는 Chr(10))로 구분된 긴 제목과 짧은 제목이 포함될 수 있습니다.

### \[JavaScript\]

```javascript
strTitle = document.Title;
document.Title = strTitle;
```

### \[VBScript\]

```vbscript
strTitle = document.Title
document.Title = strTitle
```

## 예시

### \[JavaScript\]

```javascript
document.Title = "This is a long title.\nShort title";
```

### \[VBScript\]

```vbscript
document.Title = "This is a long title." & Chr(10) & "Short title"
```

## 버전

EmEditor Professional 버전 21.8 이상에서 지원됩니다.
