# TextColor 속성 (DisplayItem 개체)

개체의 텍스트 색을 지정합니다.

### \[JavaScript\]

```javascript
rgb = item.TextColor;
item.TextColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.TextColor
item.TextColor = rgb
```

## 참고

값은 0부터 0xFFFFFF까지의 RGB 값이어야 합니다. 이 속성을 설정하면 [TextMode](text_mode)가 0(사용자 지정)으로 설정됩니다. [TextMode](text_mode)가 1(기본값) 또는 2(투명)이면 이 속성은 시스템 창 텍스트 색을 반환합니다.

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
