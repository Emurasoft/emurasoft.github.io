# SelectLine 메서드 (Selection 개체)

커서 위치의 줄을 선택합니다.

### \[JavaScript\]

```javascript
document.selection.SelectLine();
```

### \[VBScript\]

```vbscript
document.selection.SelectLine
```

## 예시

### \[JavaScript\]

다음 예시는 현재 줄을 소문자로 변경합니다.

```javascript
document.selection.SelectLine();
document.selection.ChangeCase( eeCaseLowerCase );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
