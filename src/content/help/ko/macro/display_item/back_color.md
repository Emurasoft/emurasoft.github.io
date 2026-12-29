# BackColor 속성 (DisplayItem 개체)

배경색을 0부터 0xFFFFFF까지의 RGB 값으로 지정합니다.

### \[JavaScript\]

```javascript
rgb = item.BackColor;
item.BackColor = rgb;
```

### \[VBScript\]

```vbscript
rgb = item.BackColor
item.BackColor = rgb
```

## 참고

값은 0부터 0xFFFFFF까지의 RGB 값이어야 합니다. 이 속성을 설정하면 [BackMode](back_mode)가 0(사용자 지정)으로 설정됩니다. [BackMode](back_mode)가 1(기본값) 또는 2(투명)이면 이 속성은 시스템 창 배경색을 반환합니다.

빨강은 가장 낮은 바이트, 녹색은 그다음 바이트, 파랑은 가장 높은 바이트입니다. 즉, `red | ( green << 8 ) | ( blue << 16 )`입니다. 예를 들어 순수한 빨강은 0x0000FF입니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 줄의 배경색을 연한 노란색으로 변경합니다.

```javascript
cfg = document.Config;
item = cfg.Display.ColorList.Item( eeColorCurrentLine );
item.BackColor = 255 | ( 255 << 8 ) | ( 224 << 16 );
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
