# DeleteColumn 메서드 (Document 개체)

CSV 모드에서 지정한 열을 삭제합니다.

### \[JavaScript\]

```javascript
document.DeleteColumn( iColumn1, [ iColumn2 ] );
```

### \[VBScript\]

```vbscript
document.DeleteColumn iColumn1, [ iColumn2 ]
```

## 매개 변수

`iColumn1`

삭제할 첫 번째 열을 지정합니다. 열 번호는 1부터 시작합니다.

`iColumn2`

삭제할 마지막 열을 지정합니다. 생략하면 `iColumn1`로 지정한 열 하나만 삭제됩니다.

## 예시

다음 예시는 열 3부터 열 5까지 삭제합니다.

### \[JavaScript\]

```javascript
document.DeleteColumn( 3, 5 );
```

### \[VBScript\]

```vbscript
document.DeleteColumn 3, 5
```

## 버전

EmEditor Professional 버전 21.0 이상에서 지원됩니다.
