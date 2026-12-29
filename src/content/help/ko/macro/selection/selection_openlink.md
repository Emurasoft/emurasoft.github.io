# OpenLink 메서드 (Selection 개체)

커서 위치의 하이퍼링크를 엽니다.

### \[JavaScript\]

```javascript
document.selection.OpenLink();
```

### \[VBScript\]

```vbscript
document.selection.OpenLink
```

## 예시

### \[JavaScript\]

다음 예시는 문서의 첫 번째 웹 주소로 이동하여 그 주소를 엽니다.

```javascript
document.selection.StartOfDocument();
if( document.selection.Find( "https://", eeFindNext | eeFindReplaceQuiet ) ) {
	document.selection.OpenLink();
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
