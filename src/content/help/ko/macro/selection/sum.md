# Sum 속성 (Selection 개체)

선택 영역에 포함된 숫자의 합계를 검색합니다.

### \[JavaScript\]

```javascript
v = document.selection.Sum;
```

### \[VBScript\]

```vbscript
v = document.selection.Sum
```

## 예시

### \[JavaScript\]

다음 예시는 열 3의 합계와 평균을 표시합니다.

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Sum + " / " + document.selection.Average );
```

## 버전

EmEditor Professional 버전 21.5 이상에서 지원됩니다.
