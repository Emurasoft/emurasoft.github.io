# BackMode 속성 (DisplayItem 개체)

배경에 항목의 색을 사용할지, 기본 색을 사용할지, 색을 사용하지 않을지를 지정합니다.

### \[JavaScript\]

```javascript
nMode = item.BackMode;
item.BackMode = nMode;
```

### \[VBScript\]

```vbscript
nMode = item.BackMode
item.BackMode = nMode
```

## 참고

nMode 매개 변수는 다음 값 중 하나여야 합니다.

|  |  |
| --- | --- |
| 0 | 사용자 지정 |
| 1 | 기본값 |
| 2 | 투명 |

## 예시

### \[JavaScript\]

다음 예시는 주석의 배경을 투명하게 합니다.

```javascript
cfg = document.Config;
cfg.Display.ColorList.Item( eeColorComment ).BackMode = 2;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
