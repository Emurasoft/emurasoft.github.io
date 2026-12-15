# ReadOnly 속성 (Document 개체)

문서가 읽기 전용인지 여부를 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
bReadOnly = document.ReadOnly;
document.ReadOnly = bReadOnly;
```

### \[VBScript\]

```vbscript
bReadOnly = document.ReadOnly
document.ReadOnly = bReadOnly
```

## 예시

### \[JavaScript\]

```javascript
if( document.ReadOnly )  alert( "The document is read-only" );
else  alert( "The document is not read-only." );
```

### \[VBScript\]

```vbscript
If document.ReadOnly Then
alert( "The document is read-only" )
Else
alert( "The document is not read-only." )
End If
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
