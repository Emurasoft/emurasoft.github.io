# NewLine 메서드 (Selection 개체)

커서 위치에 지정한 수의 개행 문자를 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.NewLine( [ nCount ] );
```

### \[VBScript\]

```vbscript
document.selection.NewLine [ nCount ]
```

## 매개 변수

`nCount`

선택 사항입니다. 커서 위치에 삽입할 개행 문자의 수를 지정합니다. 기본값은 1입니다.

## 예시

### \[JavaScript\]

다음 예시는 개행 문자를 두 개 삽입합니다.

```javascript
document.selection.NewLine( 2 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
