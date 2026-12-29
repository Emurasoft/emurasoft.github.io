# SmoothSpeed 속성 (ScrollProp 개체)

부드러운 스크롤의 속도를 지정합니다. 구성 속성의 [**스크롤** 페이지](../../dlg/properties/scroll/index)에 있는 **속도** 슬라이더에 해당합니다.

### \[JavaScript\]

```javascript
n = object.SmoothSpeed;
object.SmoothSpeed = n;
```

### \[VBScript\]

```vbscript
n = object.SmoothSpeed
object.SmoothSpeed = n
```

## 참고

값은 1부터 9까지 지정할 수 있습니다. 이 범위를 벗어난 값을 지정하면 오류가 발생합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 이 설정을 변경하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Scroll.SmoothSpeed = 5;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
