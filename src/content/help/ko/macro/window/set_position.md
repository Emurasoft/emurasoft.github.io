# SetPosition 메서드 (Window 개체)

창의 크기와 위치를 설정합니다.

### \[JavaScript\]

```javascript
wnd.SetPosition( x, y, width, height );
```

### \[VBScript\]

```vbscript
wnd.SetPosition x, y, width, height
```

## 매개 변수

`x`

창의 가로 위치를 픽셀 단위로 지정합니다.

`y`

창의 세로 위치를 픽셀 단위로 지정합니다.

`width`

창의 너비를 픽셀 단위로 지정합니다.

`height`

창의 높이를 픽셀 단위로 지정합니다.

## 참고

위치는 화면 좌표입니다. 자식 창의 경우 부모 창의 클라이언트 영역을 기준으로 합니다.

## 예시

### \[JavaScript\]

다음 예시는 EmEditor 창을 화면의 왼쪽 위로 이동하고 크기를 변경합니다.

```javascript
Window.SetPosition( 0, 0, 1200, 800 );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
