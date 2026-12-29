# scrollTo 메서드 (Window 개체)

지정한 위치로 창을 스크롤합니다.

### \[JavaScript\]

```javascript
scrollTo( x, y);
```

### \[VBScript\]

```vbscript
scrollTo x, y
```

## 매개 변수

`x`

스크롤할 가로 위치를 열 단위로 지정합니다. 위치는 1부터 시작합니다.

`y`

스크롤할 세로 위치를 줄 단위로 지정합니다. 위치는 1부터 시작합니다.

## 참고

Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 문서의 시작 부분을 표시합니다. 커서는 이동하지 않습니다.

```javascript
scrollTo( 1, 1 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
