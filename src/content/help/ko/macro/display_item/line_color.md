# LineColor 속성 (DisplayItem 개체)

밑줄 색을 0부터 0xFFFFFF까지의 RGB 값으로 지정합니다.

### \[JavaScript\]

```javascript
rgb = item.LineColor;
item.LineColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.LineColor
item.LineColor = rgb
```

## 참고

값은 0부터 0xFFFFFF까지의 RGB 값이어야 합니다.

빨강은 가장 낮은 바이트, 녹색은 그다음 바이트, 파랑은 가장 높은 바이트입니다. 즉, `red | ( green << 8 ) | ( blue << 16 )`입니다. 예를 들어 순수한 빨강은 0x0000FF입니다.

## 버전

EmEditor Professional 버전 19.1 이상에서 지원됩니다.
