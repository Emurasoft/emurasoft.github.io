# Average 속성 (Selection 개체)

선택 영역에 포함된 숫자의 평균을 검색합니다. 모든 숫자가 정수이면 평균은 소수 부분을 버린 정수입니다. 선택 영역에 숫자가 없으면 0이 반환됩니다.

### \[JavaScript\]

```javascript
v = document.selection.Average;
```

### \[VBScript\]

```vbscript
v = document.selection.Average
```

## 예시

### \[JavaScript\]

다음 예시는 열 3의 평균을 표시합니다.

```javascript
document.selection.SelectColumn( 3 );
alert( document.selection.Average );
```

## 버전

EmEditor Professional 버전 21.5 이상에서 지원됩니다.
