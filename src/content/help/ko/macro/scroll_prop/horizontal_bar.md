# HorizontalBar 속성 (ScrollProp 개체)

가로 스크롤 바를 언제 표시할지 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **가로 스크롤 바** 드롭다운 목록 상자에 해당합니다.

### \[JavaScript\]

```javascript
n = object.HorizontalBar;
object.HorizontalBar = n;
```

### \[VBScript\]

```vbscript
n = object.HorizontalBar
object.HorizontalBar = n
```

## 참고

값은 다음 중 하나입니다.

|  |  |
| --- | --- |
| 0 | 가로 스크롤 바를 표시하지 않습니다. |
| 1 | 필요한 경우에만 가로 스크롤 바를 표시합니다. |
| 2 | 항상 가로 스크롤 바를 표시합니다. |

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.HorizontalBar = 1;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
