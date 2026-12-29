# DestructiveInsert 메서드 (Selection 개체)

기존 텍스트를 덮어쓰면서 텍스트를 삽입합니다.

### \[JavaScript\]

```javascript
document.selection.DestructiveInsert( str );
```

### \[VBScript\]

```vbscript
document.selection.DestructiveInsert str
```

## 매개 변수

`str`

기존 텍스트를 덮어쓰면서 삽입할 문자열을 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 문서의 처음 4글자를 "****"로 덮어씁니다.

```javascript
document.selection.StartOfDocument();
document.selection.DestructiveInsert( "****" );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
