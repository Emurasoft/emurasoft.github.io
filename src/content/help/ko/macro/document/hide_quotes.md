# HideQuotes 속성 (Document 개체)

CSV 셀 선택 모드에서 임시로 따옴표 숨기기 모드가 사용되는지 여부를 나타내는 플래그를 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
b = document.HideQuotes;
document.HideQuotes = b;
```

### \[VBScript\]

```vbscript
b = document.HideQuotes
document.HideQuotes = b
```

## 예시

### \[JavaScript\]

```javascript
if( document.HideQuotes )  alert( "Hide Quotes Temporarily enabled." );
else  alert( "Hide Quotes Temporarily disabled." );
```

### \[VBScript\]

```vbscript
If document.HideQuotes Then
alert( "Hide Quotes Temporarily enabled." )
Else
alert( "Hide Quotes Temporarily disabled." )
End If
```

## 버전

EmEditor Professional 버전 20.7 이상에서 지원됩니다.
