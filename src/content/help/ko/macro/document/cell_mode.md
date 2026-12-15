# CellMode 속성 (Document 개체)

선택 모드가 셀 선택 모드인지 여부를 나타내는 플래그를 설정하거나 검색합니다.

### \[JavaScript\]

```javascript
b = document.CellMode;
document.CellMode = b;
```

### \[VBScript\]

```vbscript
b = document.CellMode
document.CellMode = b
```

## 예시

### \[JavaScript\]

```javascript
if( document.CellMode )  alert( "Cell selection mode." );
else  alert( "Not cell selection mode." );
```

### \[VBScript\]

```vbscript
If document.CellMode Then
alert( "Cell selection mode." )
Else
alert( "Not cell selection mode." )
End If
```

## 버전

EmEditor Professional 버전 15.8 이상에서 지원됩니다.
