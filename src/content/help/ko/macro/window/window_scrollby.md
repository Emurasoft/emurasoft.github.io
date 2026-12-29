# scrollBy 메서드 (Window 개체)

지정한 상대적인 양만큼 창을 스크롤합니다.

### \[JavaScript\]

```javascript
scrollBy( dx, dy );
```

### \[VBScript\]

```vbscript
scrollBy dx, dy
```

## 매개 변수

`dx`

가로로 스크롤할 양을 열 단위로 지정합니다.

`dy`

세로로 스크롤할 양을 줄 단위로 지정합니다.

## 참고

Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 아래로 10줄 스크롤합니다. 커서는 이동하지 않습니다.

```javascript
scrollBy( 0, 10 );
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
