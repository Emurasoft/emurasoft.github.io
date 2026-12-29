# Style 속성 (DisplayItem 개체)

굵게, 밑줄과 같은 텍스트의 스타일을 지정합니다.

### \[JavaScript\]

```javascript
n = item.Style;
item.Style = n;
```

### \[VBScript\]

```vbscript
n = item.Style
item.Style = n
```

## 참고

nStyle 매개 변수는 다음 값 중 하나여야 합니다.

|  |  |
| --- | --- |
| 0 | 일반 |
| 1 | 밑줄 |
| 2 | 굵게 |
| 3 | 기울이기 |
| 4 | 물결 모양 줄 |
| 5 | 점선 |
| 6 | 굵은 줄 |

## 예시

### \[JavaScript\]

다음 예시는 URL에 밑줄을 표시합니다.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorURL ).Style = 1;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
