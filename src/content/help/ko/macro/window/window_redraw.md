# Redraw 속성 (Window 개체)

EmEditor의 변경 내용을 다시 그리도록 허용하거나 다시 그리지 않도록 합니다.

### \[JavaScript\]

```javascript
b = Redraw;
Redraw = b;
```

### \[VBScript\]

```vbscript
b = Redraw
Redraw = b
```

## 참고

Window 개체가 EmEditor 창이 아니면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 매크로가 텍스트를 변경하는 동안 창을 다시 그리지 않으므로 매크로가 더 빠르게 실행됩니다.

```javascript
Redraw = false;
for( i = 1; i <= 1000; i++ ) {
	document.writeln( i );
}
Redraw = true;
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
