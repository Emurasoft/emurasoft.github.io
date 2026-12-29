# hWnd 속성 (Window 개체)

창의 핸들 값을 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
h = wnd.hWnd;
wnd.hWnd = h;
```

### \[VBScript\]

```vbscript
h = wnd.hWnd
wnd.hWnd = h
```

## 예시

### \[JavaScript\]

다음 예시는 EmEditor 창의 핸들을 Spy++와 같은 프로그램에 표시되는 것처럼 16진수로 표시합니다.

```javascript
alert( Number( Window.hWnd ).toString( 16 ) );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
