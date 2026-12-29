# LeftX 속성 (Window 개체)

지정한 창의 가로 위치를 픽셀 단위로 반환하거나 설정합니다.

### \[JavaScript\]

```javascript
x = wnd.LeftX;
wnd.LeftX = x;
```

### \[VBScript\]

```vbscript
x = wnd.LeftX
wnd.LeftX = x
```

## 참고

반환되는 위치는 화면 좌표입니다. 자식 창에 설정할 때는 부모 창의 클라이언트 영역을 기준으로 한 위치를 지정합니다.

## 예시

### \[JavaScript\]

다음 예시는 EmEditor 창을 화면의 왼쪽 가장자리로 이동합니다.

```javascript
Window.LeftX = 0;
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
