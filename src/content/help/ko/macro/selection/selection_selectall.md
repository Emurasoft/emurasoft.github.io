# SelectAll 메서드 (Selection 개체)

문서 전체를 선택합니다.

### \[JavaScript\]

```javascript
document.selection.SelectAll();
```

### \[VBScript\]

```vbscript
document.selection.SelectAll
```

## 예시

### \[JavaScript\]

다음 예시는 개행 문자를 제외한 문서의 글자 수를 표시합니다.

```javascript
document.selection.SelectAll();
str = document.selection.Text.replace( /[\r\n]/g, "" );
document.selection.Collapse();
alert( str.length );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
